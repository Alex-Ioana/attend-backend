import { Injectable } from '@nestjs/common';

import type { MembershipRecord, MembershipsRepository } from '../../memberships/memberships.repository.js';

@Injectable()
export class InMemoryMembershipsRepository implements MembershipsRepository {
  private readonly memberships = new Map<string, MembershipRecord>();

  async findByAccountId(accountId: string): Promise<MembershipRecord | undefined> {
    return this.memberships.get(accountId);
  }

  async save(membership: MembershipRecord): Promise<MembershipRecord> {
    this.memberships.set(membership.accountId, membership);
    return membership;
  }
}
