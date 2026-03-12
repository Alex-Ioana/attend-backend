import { Injectable } from '@nestjs/common';

@Injectable()
export class PerksService {
  getOverview() {
    return {
      domain: 'perks',
      status: 'not_implemented',
    };
  }
}
