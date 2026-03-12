import { Injectable } from '@nestjs/common';

@Injectable()
export class CuratorsService {
  getOverview() {
    return {
      domain: 'curators',
      status: 'not_implemented',
    };
  }
}
