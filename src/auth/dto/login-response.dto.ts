import { ApiProperty } from "@nestjs/swagger";

export class LoginDataDto {
    @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
    accessToken: string;

    @ApiProperty({ example: 900, description: 'Thời gian hết hạn (giây)' })
    expiresIn: number;
}

export class LoginResDto {
    @ApiProperty({ example: true })
    success: boolean;

    @ApiProperty({ type: LoginDataDto })
    data: LoginDataDto;
}