import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto, LoginResDto } from './dto';
import { Public } from '@nestjs/authentication';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @Public()
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Login into the app' })
    @ApiOkResponse({ type: LoginResDto })
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }
}
