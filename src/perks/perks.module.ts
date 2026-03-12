import { Module } from '@nestjs/common';

import { PerksController } from './perks.controller.js';
import { PerksService } from './perks.service.js';

@Module({
  controllers: [PerksController],
  providers: [PerksService],
  exports: [PerksService],
})
export class PerksModule {}
