import { Injectable } from '@nestjs/common';

@Injectable()
export class AccountsService {
  getOverview() {
    return {
      domain: 'accounts',
      status: 'not_implemented',
    };
  }
}
