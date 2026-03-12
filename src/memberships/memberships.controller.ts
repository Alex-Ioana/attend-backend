import { Body, Controller, Get, Headers, Post } from '@nestjs/common';

import type { ActivateTrialRequest } from './dto/memberships.requests.js';
import type { MembershipStatusResponse } from './dto/memberships.responses.js';
import { MembershipsService } from './memberships.service.js';

@Controller('memberships')
export class MembershipsController {
  constructor(private readonly service: MembershipsService) {}

  @Get('status')
  getStatus(@Headers('authorization') authorization?: string): Promise<MembershipStatusResponse> {
    return this.service.getStatus(authorization);
  }

  @Post('activate-trial')
  activateTrial(
    @Headers('authorization') authorization?: string,
    @Body() body?: ActivateTrialRequest,
  ): Promise<MembershipStatusResponse> {
    return this.service.activateTrial(authorization, body);
  }
}
