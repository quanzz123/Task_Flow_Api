import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { isUniqueViolation, normalizeEmail } from '../common/utils';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, GetUserFIlterDto } from './dto';

const USER_PUBLIC_SELECT = [
    'id',
    'fullName',
    'email',
    'avatarUrl',
    'isActive',
    'isPrimary',
    'hashPassword',
    'systemRole',
] as const;

@Injectable()
export class UsersService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly passwordHasher: PasswordHasher,
    ) { }

    async create(dto: CreateUserDto) {
        const email = normalizeEmail(dto.email);
        const passwordHash = await this.passwordHasher.hash(dto.password);

        try {
            return await this.prisma.orm.public.User
                .select(...USER_PUBLIC_SELECT)
                .create({
                    email,
                    passwordHash,
                    fullName: dto.fullName.trim(),
                    ...(dto.avatarUrl !== undefined && { avatarUrl: dto.avatarUrl }),
                    ...(dto.systemRole !== undefined && { systemRole: dto.systemRole }),
                    ...(dto.isActive !== undefined && { isActive: dto.isActive }),
                });
        } catch (error) {
            if (isUniqueViolation(error)) {
                throw new ConflictException('Email already exists');
            }
            throw error;
        }
    }

    async findAll(filter: GetUserFIlterDto) {
        const { search, isActive, page, limit, sortBy, sortOrder } = filter;
        const term = search?.trim();

        const baseQuery = this.prisma.orm.public.User
            .with((q) => isActive !== undefined && q.where({ isActive }))
            .with((q) =>
                Boolean(term) &&
                q.where((u, { fns }) =>
                    fns.or(
                        u.fullName.ilike(`%${term}%`),
                        u.email.ilike(`%${term}%`),
                    ),
                ),
            );

        const [{ total }, items] = await Promise.all([
            baseQuery.aggregate((agg) => ({ total: agg.count() })),
            baseQuery
                .select(...USER_PUBLIC_SELECT)
                .orderBy((u) =>
                    sortOrder === 'asc' ? u[sortBy].asc() : u[sortBy].desc(),
                )
                .limit(limit)
                .offset((page - 1) * limit)
                .all(),
        ]);

        return {
            items,
            meta: {
                total,
                page,
                limit,
            },
        };
    }

    async findOne(id: number) {
        const user = await this.prisma.orm.public.User
            .select(...USER_PUBLIC_SELECT)
            .first({ id });

        if (!user) {
            throw new NotFoundException(`User #${id} not found`);
        }

        return user;
    }
}
