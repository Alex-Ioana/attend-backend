import { Controller, Get } from '@nestjs/common';

import { PerksService } from './perks.service.js';

@Controller('perks')
export class PerksController {
  constructor(private readonly service: PerksService) {}

  @Get('overview')
  getOverview() {
    return this.service.getOverview();
  }
}
