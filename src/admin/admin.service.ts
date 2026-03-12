import { Injectable } from '@nestjs/common';

@Injectable()
export class AdminService {
  getOverview() {
    return {
      domain: 'admin',
      status: 'not_implemented',
    };
  }
}
