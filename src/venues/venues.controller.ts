import { Controller, Get } from '@nestjs/common';

import { VenuesService } from './venues.service.js';

@Controller('venues')
export class VenuesController {
  constructor(private readonly service: VenuesService) {}

  @Get('overview')
  getOverview() {
    return this.service.getOverview();
  }
}
