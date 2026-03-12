export type IdentifierType = 'email' | 'phone';

export interface SessionAccount {
  accountId: string;
  identifierType: IdentifierType;
  identifierValue: string;
}

export interface AuthTokens {
  accessToken: string;
  accessTokenExpiresAt: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
}

export interface AuthSessionResponse {
  account: SessionAccount;
  tokens: AuthTokens;
}
