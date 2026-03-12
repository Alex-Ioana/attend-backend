export interface PresenceClaimRecord {
  id: string;
  accountId: string;
  venueId: string;
  challengeHash: string;
  deviceFingerprintHash: string | null;
  claimStatus: 'accepted';
  claimedAt: string;
}

export interface PresenceRepository {
  hasClaimForAccountChallenge(accountId: string, challengeHash: string): Promise<boolean>;
  save(claim: PresenceClaimRecord): Promise<PresenceClaimRecord>;
  findByAccountId(accountId: string): Promise<PresenceClaimRecord[]>;
}
