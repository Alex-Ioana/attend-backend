import { Injectable } from '@nestjs/common';

@Injectable()
export class ContentService {
  getOverview() {
    return {
      domain: 'content',
      status: 'not_implemented',
    };
  }
}
