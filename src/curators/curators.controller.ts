import { Controller, Get } from '@nestjs/common';

import { CuratorsService } from './curators.service.js';

@Controller('curators')
export class CuratorsController {
  constructor(private readonly service: CuratorsService) {}

  @Get('overview')
  getOverview() {
    return this.service.getOverview();
  }
}
