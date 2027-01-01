import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';
export class LoginDto {

    @ApiProperty({
        description: 'email dang nhap',
        example: 'admin@gmail.com'
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        description: 'mat khau dang nhap',
        example: 'admin123'
    })
    @IsString()
    @MinLength(8)
    password: string;
}