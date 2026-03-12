import { Injectable } from '@nestjs/common';

import type { PresenceClaimRecord, PresenceRepository } from '../../presence/presence.repository.js';
import { PostgresService } from './postgres.service.js';

interface PresenceRow {
  id: string;
  account_id: string;
  venue_id: string;
  challenge_token_hash: string;
  device_fingerprint_hash: string | null;
  claim_status: 'accepted';
  claimed_at: Date;
}

@Injectable()
export class PostgresPresenceRepository implements PresenceRepository {
  constructor(private readonly postgres: PostgresService) {}

  async hasClaimForAccountChallenge(accountId: string, challengeHash: string): Promise<boolean> {
    const result = await this.postgres.query<{ exists: boolean }>(
      `select exists(
         select 1 from presence_claims where account_id = $1 and challenge_token_hash = $2
       )`,
      [accountId, challengeHash],
    );

    return Boolean(result.rows[0]?.exists);
  }

  async save(claim: PresenceClaimRecord): Promise<PresenceClaimRecord> {
    const result = await this.postgres.query<PresenceRow>(
      `insert into presence_claims (
         id, account_id, venue_id, challenge_token_hash, device_fingerprint_hash, claim_status, claimed_at
       ) values ($1, $2, $3, $4, $5, $6, $7)
       returning id, account_id, venue_id, challenge_token_hash, device_fingerprint_hash, claim_status, claimed_at`,
      [
        claim.id,
        claim.accountId,
        claim.venueId,
        claim.challengeHash,
        claim.deviceFingerprintHash,
        claim.claimStatus,
        claim.claimedAt,
      ],
    );

    return this.mapRow(result.rows[0]);
  }

  async findByAccountId(accountId: string): Promise<PresenceClaimRecord[]> {
    const result = await this.postgres.query<PresenceRow>(
      `select id, account_id, venue_id, challenge_token_hash, device_fingerprint_hash, claim_status, claimed_at
       from presence_claims
       where account_id = $1
       order by claimed_at desc`,
      [accountId],
    );

    return result.rows.map((row) => this.mapRow(row));
  }

  private mapRow(row: PresenceRow): PresenceClaimRecord {
    return {
      id: row.id,
      accountId: row.account_id,
      venueId: row.venue_id,
      challengeHash: row.challenge_token_hash,
      deviceFingerprintHash: row.device_fingerprint_hash,
      claimStatus: row.claim_status,
      claimedAt: row.claimed_at.toISOString(),
    };
  }
}
