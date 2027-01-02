import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GetUserFIlterDto } from './dto';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) { }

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
                .select(
                    'id',
                    'fullName',
                    'email',
                    'avatarUrl',
                    'isActive',
                    'isPrimary',
                    'hashPassword',
                    'systemRole',
                )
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
            .select(
                'id',
                'fullName',
                'email',
                'avatarUrl',
                'isActive',
                'isPrimary',
                'hashPassword',
                'systemRole',
            )
            .first({ id });

        if (!user) {
            throw new NotFoundException(`User #${id} not found`);
        }

        return user;
    }
}
