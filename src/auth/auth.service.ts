import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PasswordHasher, TokenService } from '@nestjs/authentication';
import { LoginDto } from './dto';
import { normalizeEmail } from '../common/utils';

@Injectable()
export class AuthService {
    constructor(
        private readonly passwordHasher: PasswordHasher,
        private readonly prisma: PrismaService,
        private readonly tokens: TokenService
    ) { }

    async login(dto: LoginDto) {
        const email = normalizeEmail(dto.email);

        const user = await this.prisma.orm.public.User
            .select('id', 'email', 'fullName', 'passwordHash', 'systemRole')
            .first({ email });

        const inValid = await this.passwordHasher.verify(dto.password, user?.passwordHash);

        if (!inValid || !user) {
            throw new UnauthorizedException('Email or Password is not correct')
        }

        const token = await this.tokens.issue(String(user.id), {
            method: 'password',

        });

        return {
            ...token,
            role: user.systemRole
        };

    }
}
