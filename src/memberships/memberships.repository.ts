export interface MembershipRecord {
  accountId: string;
  planType: 'member_basic';
  subscriptionStatus: 'inactive' | 'trialing' | 'active' | 'past_due' | 'canceled';
  trialStartedAt: string | null;
  trialEndsAt: string | null;
  currentPeriodStartsAt: string | null;
  currentPeriodEndsAt: string | null;
}

export interface MembershipsRepository {
  findByAccountId(accountId: string): Promise<MembershipRecord | undefined>;
  save(membership: MembershipRecord): Promise<MembershipRecord>;
}
