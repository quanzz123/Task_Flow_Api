import type { } from '@nestjs/authentication'; // cần để TypeScript resolve augmentation ở chế độ nodenext

export interface AuthUser {
    id: number;
    email: string;
    fullName: string | null;
}

declare module '@nestjs/authentication' {
    interface AuthenticationTypes {
        user: AuthUser;
        refreshTokens: false;
    }
}