import type { IdentifierType, SessionAccount } from '../common/auth/auth.types.js';

export interface AccountRecord extends SessionAccount {
  passwordHash: string;
  displayName?: string;
}

export interface AuthSessionRecord {
  accountId: string;
  refreshToken: string;
  refreshTokenExpiresAt: Date;
  accessToken: string;
  accessTokenExpiresAt: Date;
}

export interface AuthAccountRepository {
  findByIdentifier(identifierValue: string): Promise<AccountRecord | undefined>;
  findById(accountId: string): Promise<AccountRecord | undefined>;
  create(account: AccountRecord): Promise<AccountRecord>;
}

export interface AuthSessionRepository {
  save(session: AuthSessionRecord): Promise<void>;
  findByRefreshToken(refreshToken: string): Promise<AuthSessionRecord | undefined>;
  findByAccessToken(accessToken: string): Promise<AuthSessionRecord | undefined>;
  deleteByRefreshToken(refreshToken: string): Promise<void>;
}

export interface NormalizedIdentifier {
  type: IdentifierType;
  normalizedValue: string;
}
