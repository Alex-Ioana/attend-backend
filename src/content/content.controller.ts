import { Controller, Get } from '@nestjs/common';

import { ContentService } from './content.service.js';

@Controller('content')
export class ContentController {
  constructor(private readonly service: ContentService) {}

  @Get('overview')
  getOverview() {
    return this.service.getOverview();
  }
}
