import type { } from '@nestjs/authentication'; // cần để TypeScript resolve augmentation ở chế độ nodenext

export type SystemRole = 'USER' | 'SUPER_ADMIN';

export interface AuthUser {
    id: number;
    email: string;
    fullName: string | null;
    systemRole: SystemRole;
}

declare module '@nestjs/authentication' {
    interface AuthenticationTypes {
        user: AuthUser;
        refreshTokens: false;
    }
}
