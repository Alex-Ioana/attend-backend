import { Injectable } from '@nestjs/common';

import type { PresenceClaimRecord, PresenceRepository } from '../../presence/presence.repository.js';

@Injectable()
export class InMemoryPresenceRepository implements PresenceRepository {
  private readonly claims: PresenceClaimRecord[] = [];
  private readonly claimKeys = new Set<string>();

  async hasClaimForAccountChallenge(accountId: string, challengeHash: string): Promise<boolean> {
    return this.claimKeys.has(`${accountId}:${challengeHash}`);
  }

  async save(claim: PresenceClaimRecord): Promise<PresenceClaimRecord> {
    this.claims.unshift(claim);
    this.claimKeys.add(`${claim.accountId}:${claim.challengeHash}`);
    return claim;
  }

  async findByAccountId(accountId: string): Promise<PresenceClaimRecord[]> {
    return this.claims.filter((claim) => claim.accountId === accountId);
  }
}
