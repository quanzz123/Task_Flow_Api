import { ApiProperty } from "@nestjs/swagger";
import { PaginationMetaDto } from "../../common/dto";

export class UserResDro {

    @ApiProperty({ example: 1 })
    id: number;

    @ApiProperty({ example: 'Nguyen Quoc Long' })
    fullName: string;

    @ApiProperty({ example: 'Long@gmail.com' })
    email: string;

    @ApiProperty({ example: 'https://api.demo.ai/avatar.png', nullable: true })
    avatarUrl: string | null;

    @ApiProperty({ example: true })
    isActive: boolean;

    @ApiProperty({ example: true })
    isPrimary: boolean;

    @ApiProperty({ example: true })
    hashPassword: boolean;

    @ApiProperty({ example: 'USER' })
    systemRole: string;

}

export class PaginatedUsersResDto {

    @ApiProperty({ type: [UserResDro] })
    items: UserResDro[];

    @ApiProperty({ type: PaginationMetaDto })
    meta: PaginationMetaDto;

}