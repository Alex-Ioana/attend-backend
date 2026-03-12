import { Module } from '@nestjs/common';

import { CuratorsController } from './curators.controller.js';
import { CuratorsService } from './curators.service.js';

@Module({
  controllers: [CuratorsController],
  providers: [CuratorsService],
  exports: [CuratorsService],
})
export class CuratorsModule {}
