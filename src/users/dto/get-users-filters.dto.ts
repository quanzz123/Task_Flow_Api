import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Max, Min } from "class-validator";
import { Transform, Type } from 'class-transformer';

export const USER_SORT_FILTER = [
    'createdAt',
    'updatedAt',
    'fullName',
    'email',
] as const;

export type UserSortFilter = (typeof USER_SORT_FILTER)[number];

export class GetUserFIlterDto {

    @IsOptional()
    @IsString()
    @ApiPropertyOptional({
        description: 'search with title',
        example: 'nguyen',
    })
    search?: string;

    @IsOptional()
    @Transform(({ value }) => {
        if (value === 'true' || value === true) return true;
        if (value === 'false' || value === false) return false;
        return value;
    })
    @IsBoolean()
    @ApiPropertyOptional({
        description: 'is active',
        example: true,
    })
    isActive?: boolean;

    @ApiPropertyOptional({
        description: 'page number',
        default: 1,
        minimum: 1,
        type: Number,
    })
    @IsOptional()
    @IsInt()
    @Min(1)
    @Type(() => Number)
    page: number = 1;

    @ApiPropertyOptional({
        description: 'limit number',
        default: 10,
        minimum: 1,
        maximum: 100,
        type: Number,
    })
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(100)
    @Type(() => Number)
    limit: number = 10;

    @ApiPropertyOptional({
        description: 'sort by',
        enum: USER_SORT_FILTER,
        default: 'createdAt',
    })
    @IsIn(USER_SORT_FILTER)
    @IsOptional()
    sortBy: UserSortFilter = 'createdAt';

    @ApiPropertyOptional({
        description: 'sort order',
        enum: ['asc', 'desc'],
        default: 'desc',
    })
    @IsIn(['asc', 'desc'])
    @IsOptional()
    sortOrder: 'asc' | 'desc' = 'desc';
}