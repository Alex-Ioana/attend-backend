import { Body, Controller, Get, Headers, Post } from '@nestjs/common';

import type { RedeemQrRequest } from './dto/presence.requests.js';
import { PresenceService } from './presence.service.js';

@Controller('presence')
export class PresenceController {
  constructor(private readonly service: PresenceService) {}

  @Post('redeem-qr')
  redeemQr(
    @Headers('authorization') authorization?: string,
    @Body() body?: RedeemQrRequest,
  ) {
    return this.service.redeemQr(authorization, body);
  }

  @Get('history')
  getHistory(@Headers('authorization') authorization?: string) {
    return this.service.getHistory(authorization);
  }
}
