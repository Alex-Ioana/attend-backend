import { Controller, Get } from '@nestjs/common';

import { AccountsService } from './accounts.service.js';

@Controller('accounts')
export class AccountsController {
  constructor(private readonly service: AccountsService) {}

  @Get('overview')
  getOverview() {
    return this.service.getOverview();
  }
}
