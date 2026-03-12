import { Injectable } from '@nestjs/common';

@Injectable()
export class AnalyticsService {
  getOverview() {
    return {
      domain: 'analytics',
      status: 'not_implemented',
    };
  }
}
