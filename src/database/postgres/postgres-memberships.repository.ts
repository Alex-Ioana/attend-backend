import { Injectable } from '@nestjs/common';

import type { MembershipRecord, MembershipsRepository } from '../../memberships/memberships.repository.js';
import { PostgresService } from './postgres.service.js';

interface MembershipRow {
  account_id: string;
  plan_type: 'member_basic';
  subscription_status: 'inactive' | 'trialing' | 'active' | 'past_due' | 'canceled';
  trial_started_at: Date | null;
  trial_ends_at: Date | null;
  current_period_starts_at: Date | null;
  current_period_ends_at: Date | null;
}

@Injectable()
export class PostgresMembershipsRepository implements MembershipsRepository {
  constructor(private readonly postgres: PostgresService) {}

  async findByAccountId(accountId: string): Promise<MembershipRecord | undefined> {
    const result = await this.postgres.query<MembershipRow>(
      `select account_id, plan_type, subscription_status, trial_started_at, trial_ends_at, current_period_starts_at, current_period_ends_at
       from memberships
       where account_id = $1
       limit 1`,
      [accountId],
    );

    return result.rows[0] ? this.mapRow(result.rows[0]) : undefined;
  }

  async save(membership: MembershipRecord): Promise<MembershipRecord> {
    const result = await this.postgres.query<MembershipRow>(
      `insert into memberships (
         account_id, plan_type, subscription_status, trial_started_at, trial_ends_at, current_period_starts_at, current_period_ends_at
       ) values ($1, $2, $3, $4, $5, $6, $7)
       on conflict (account_id)
       do update set
         plan_type = excluded.plan_type,
         subscription_status = excluded.subscription_status,
         trial_started_at = excluded.trial_started_at,
         trial_ends_at = excluded.trial_ends_at,
         current_period_starts_at = excluded.current_period_starts_at,
         current_period_ends_at = excluded.current_period_ends_at,
         updated_at = now()
       returning account_id, plan_type, subscription_status, trial_started_at, trial_ends_at, current_period_starts_at, current_period_ends_at`,
      [
        membership.accountId,
        membership.planType,
        membership.subscriptionStatus,
        membership.trialStartedAt,
        membership.trialEndsAt,
        membership.currentPeriodStartsAt,
        membership.currentPeriodEndsAt,
      ],
    );

    return this.mapRow(result.rows[0]);
  }

  private mapRow(row: MembershipRow): MembershipRecord {
    return {
      accountId: row.account_id,
      planType: row.plan_type,
      subscriptionStatus: row.subscription_status,
      trialStartedAt: row.trial_started_at?.toISOString() ?? null,
      trialEndsAt: row.trial_ends_at?.toISOString() ?? null,
      currentPeriodStartsAt: row.current_period_starts_at?.toISOString() ?? null,
      currentPeriodEndsAt: row.current_period_ends_at?.toISOString() ?? null,
    };
  }
}
