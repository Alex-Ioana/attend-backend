import { Injectable } from '@nestjs/common';

@Injectable()
export class VenuesService {
  getOverview() {
    return {
      domain: 'venues',
      status: 'not_implemented',
    };
  }
}
