import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsBoolean,
    IsEmail,
    IsIn,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUrl,
    MaxLength,
    MinLength,
    ValidateIf,
} from 'class-validator';
import type { SystemRole } from '../../auth/auth.types';

const SYSTEM_ROLES: SystemRole[] = ['USER', 'SUPER_ADMIN'];

export class CreateUserDto {
    @IsEmail()
    @IsNotEmpty()
    @ApiProperty({ example: 'user@example.com' })
    email: string;

    @IsString()
    @MinLength(6)
    @MaxLength(100)
    @ApiProperty({ example: 'Secret@123', minLength: 6 })
    password: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    @ApiProperty({ example: 'Nguyen Van A' })
    fullName: string;

    @IsOptional()
    @IsUrl()
    @ApiPropertyOptional({ example: 'https://api.demo.ai/avatar.png' })
    avatarUrl?: string;

    @ValidateIf((_, value) => value !== undefined)
    @IsIn(SYSTEM_ROLES)
    @ApiPropertyOptional({ enum: SYSTEM_ROLES, default: 'USER' })
    systemRole?: SystemRole;

    @ValidateIf((_, value) => value !== undefined)
    @IsBoolean()
    @ApiPropertyOptional({ default: true })
    isActive?: boolean;
}
