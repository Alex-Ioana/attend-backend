import { BadRequestException, Inject, Injectable } from '@nestjs/common';

import { AuthService } from '../auth/auth.service.js';
import { MEMBERSHIPS_REPOSITORY } from '../database/database.tokens.js';
import type { MembershipsRepository } from './memberships.repository.js';
import type { ActivateTrialRequest } from './dto/memberships.requests.js';
import type { MembershipRecord, MembershipStatusResponse } from './dto/memberships.responses.js';

@Injectable()
export class MembershipsService {
  constructor(
    private readonly authService: AuthService,
    @Inject(MEMBERSHIPS_REPOSITORY)
    private readonly memberships: MembershipsRepository,
  ) {}

  async getStatus(authorizationHeader?: string): Promise<MembershipStatusResponse> {
    const account = await this.authService.requireAccountFromAuthorizationHeader(authorizationHeader);
    const membership = (await this.memberships.findByAccountId(account.accountId)) ?? await this.createDefaultMembership(account.accountId);

    return {
      accountId: account.accountId,
      membership,
    };
  }

  async activateTrial(
    authorizationHeader?: string,
    body?: ActivateTrialRequest,
  ): Promise<MembershipStatusResponse> {
    const account = await this.authService.requireAccountFromAuthorizationHeader(authorizationHeader);

    if (body?.accountId && body.accountId !== account.accountId) {
      throw new BadRequestException('Trial can only be activated for the authenticated account.');
    }

    const existing = (await this.memberships.findByAccountId(account.accountId)) ?? await this.createDefaultMembership(account.accountId);

    if (existing.trialStartedAt) {
      throw new BadRequestException('Trial has already been activated.');
    }

    const now = new Date();
    const endsAt = new Date(now.getTime() + 1000 * 60 * 60 * 24 * 14);

    const updated = await this.memberships.save({
      ...existing,
      subscriptionStatus: 'trialing',
      trialStartedAt: now.toISOString(),
      trialEndsAt: endsAt.toISOString(),
      currentPeriodStartsAt: now.toISOString(),
      currentPeriodEndsAt: endsAt.toISOString(),
    });

    return {
      accountId: account.accountId,
      membership: updated,
    };
  }

  private createDefaultMembership(accountId: string): Promise<MembershipRecord> {
    return this.memberships.save({
      accountId,
      planType: 'member_basic',
      subscriptionStatus: 'inactive',
      trialStartedAt: null,
      trialEndsAt: null,
      currentPeriodStartsAt: null,
      currentPeriodEndsAt: null,
    });
  }
}
