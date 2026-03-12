import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { createHash, randomUUID } from 'node:crypto';

import { AuthService } from '../auth/auth.service.js';
import { PRESENCE_REPOSITORY } from '../database/database.tokens.js';
import type { RedeemQrRequest } from './dto/presence.requests.js';
import type { PresenceRepository } from './presence.repository.js';

@Injectable()
export class PresenceService {
  constructor(
    private readonly authService: AuthService,
    @Inject(PRESENCE_REPOSITORY)
    private readonly presence: PresenceRepository,
  ) {}

  async redeemQr(authorizationHeader?: string, body?: RedeemQrRequest) {
    const account = await this.authService.requireAccountFromAuthorizationHeader(authorizationHeader);

    if (!body?.challengeToken?.trim()) {
      throw new BadRequestException('challengeToken is required.');
    }

    const challengeToken = body.challengeToken.trim();

    if (challengeToken.length < 12) {
      throw new BadRequestException('challengeToken format is invalid.');
    }

    const venueId = body.venueId?.trim() || 'unknown-venue';
    const challengeHash = this.hashValue(challengeToken);

    if (await this.presence.hasClaimForAccountChallenge(account.accountId, challengeHash)) {
      throw new BadRequestException('QR challenge has already been redeemed by this account.');
    }

    const claim = await this.presence.save({
      id: randomUUID(),
      accountId: account.accountId,
      venueId,
      challengeHash,
      deviceFingerprintHash: body.deviceFingerprint?.trim()
        ? this.hashValue(body.deviceFingerprint.trim())
        : null,
      claimStatus: 'accepted',
      claimedAt: new Date().toISOString(),
    });

    return {
      claim: {
        id: claim.id,
        venueId: claim.venueId,
        claimStatus: claim.claimStatus,
        claimedAt: claim.claimedAt,
      },
      antiAbuse: {
        replayProtected: true,
        challengeHash,
      },
    };
  }

  async getHistory(authorizationHeader?: string) {
    const account = await this.authService.requireAccountFromAuthorizationHeader(authorizationHeader);

    return {
      accountId: account.accountId,
      claims: (await this.presence.findByAccountId(account.accountId)).map((claim) => ({
        id: claim.id,
        venueId: claim.venueId,
        claimStatus: claim.claimStatus,
        claimedAt: claim.claimedAt,
      })),
    };
  }

  private hashValue(value: string): string {
    return createHash('sha256').update(value).digest('hex');
  }
}
