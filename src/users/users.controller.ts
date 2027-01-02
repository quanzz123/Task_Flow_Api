import {
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Query,
    UseGuards,
} from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiOkResponse,
    ApiOperation,
    ApiTags,
} from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { GetUserFIlterDto, PaginatedUsersResDto, UserResDro } from './dto';
import { UsersService } from './users.service';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(RolesGuard)
@Roles('SUPER_ADMIN')
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    @ApiOperation({ summary: 'Get list of users (Admin only)' })
    @ApiOkResponse({ type: PaginatedUsersResDto })
    findAll(@Query() filter: GetUserFIlterDto) {
        return this.usersService.findAll(filter);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get user detail by ID (Admin only)' })
    @ApiOkResponse({ type: UserResDro })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findOne(id);
    }
}
