import { Body, Controller, Get, Headers, Post } from '@nestjs/common';

import type { LoginRequest, LogoutRequest, RefreshSessionRequest, RegisterRequest } from './dto/auth.requests.js';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Post('register')
  register(@Body() body: RegisterRequest) {
    return this.service.register(body);
  }

  @Post('login')
  login(@Body() body: LoginRequest) {
    return this.service.login(body);
  }

  @Post('refresh')
  refresh(@Body() body: RefreshSessionRequest) {
    return this.service.refresh(body);
  }

  @Post('logout')
  logout(@Body() body: LogoutRequest) {
    return this.service.logout(body);
  }

  @Get('me')
  me(@Headers('authorization') authorization?: string) {
    return this.service.me(authorization);
  }
}
