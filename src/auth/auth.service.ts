import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { createHash, randomUUID } from 'node:crypto';

import type { AuthSessionResponse, SessionAccount } from '../common/auth/auth.types.js';
import {
  AUTH_ACCOUNT_REPOSITORY,
  AUTH_SESSION_REPOSITORY,
} from '../database/database.tokens.js';
import type { AuthAccountRepository, AuthSessionRepository, NormalizedIdentifier } from './auth.repository.js';
import type {
  LoginRequest,
  LogoutRequest,
  RefreshSessionRequest,
  RegisterRequest,
} from './dto/auth.requests.js';

@Injectable()
export class AuthService {
  constructor(
    @Inject(AUTH_ACCOUNT_REPOSITORY)
    private readonly accounts: AuthAccountRepository,
    @Inject(AUTH_SESSION_REPOSITORY)
    private readonly sessions: AuthSessionRepository,
  ) {}

  async register(input: RegisterRequest): Promise<AuthSessionResponse> {
    const identifier = this.normalizeIdentifier(input.identifier);

    if (await this.accounts.findByIdentifier(identifier.normalizedValue)) {
      throw new BadRequestException('Identifier is already registered.');
    }

    if (input.password.trim().length < 8) {
      throw new BadRequestException('Password must be at least 8 characters.');
    }

    const account = await this.accounts.create({
      accountId: randomUUID(),
      identifierType: identifier.type,
      identifierValue: identifier.normalizedValue,
      passwordHash: this.hashValue(input.password),
      displayName: input.displayName?.trim() || undefined,
    });

    return this.issueSession(account);
  }

  async login(input: LoginRequest): Promise<AuthSessionResponse> {
    const identifier = this.normalizeIdentifier(input.identifier);
    const account = await this.accounts.findByIdentifier(identifier.normalizedValue);

    if (!account || account.passwordHash !== this.hashValue(input.password)) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    return this.issueSession(account);
  }

  async refresh(input: RefreshSessionRequest): Promise<AuthSessionResponse> {
    const session = await this.sessions.findByRefreshToken(input.refreshToken);

    if (!session || session.refreshTokenExpiresAt.getTime() <= Date.now()) {
      throw new UnauthorizedException('Refresh token is invalid or expired.');
    }

    const account = await this.findAccountById(session.accountId);
    await this.sessions.deleteByRefreshToken(input.refreshToken);

    return this.issueSession(account);
  }

  async logout(input: LogoutRequest): Promise<{ success: true }> {
    await this.sessions.deleteByRefreshToken(input.refreshToken);
    return { success: true };
  }

  async me(authorizationHeader?: string): Promise<{ account: SessionAccount }> {
    return {
      account: await this.requireAccountFromAuthorizationHeader(authorizationHeader),
    };
  }

  async requireAccountFromAuthorizationHeader(authorizationHeader?: string): Promise<SessionAccount> {
    const accessToken = this.extractBearerToken(authorizationHeader);
    const session = await this.sessions.findByAccessToken(accessToken);

    if (!session || session.accessTokenExpiresAt.getTime() <= Date.now()) {
      throw new UnauthorizedException('Access token is invalid or expired.');
    }

    const account = await this.findAccountById(session.accountId);

    return {
      accountId: account.accountId,
      identifierType: account.identifierType,
      identifierValue: account.identifierValue,
    };
  }

  private async issueSession(account: {
    accountId: string;
    identifierType: SessionAccount['identifierType'];
    identifierValue: string;
  }): Promise<AuthSessionResponse> {
    const accessToken = `atk_${randomUUID()}`;
    const refreshToken = `rtk_${randomUUID()}`;
    const accessTokenExpiresAt = new Date(Date.now() + 1000 * 60 * 15);
    const refreshTokenExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30);

    await this.sessions.save({
      accountId: account.accountId,
      accessToken,
      accessTokenExpiresAt,
      refreshToken,
      refreshTokenExpiresAt,
    });

    return {
      account: {
        accountId: account.accountId,
        identifierType: account.identifierType,
        identifierValue: account.identifierValue,
      },
      tokens: {
        accessToken,
        accessTokenExpiresAt: accessTokenExpiresAt.toISOString(),
        refreshToken,
        refreshTokenExpiresAt: refreshTokenExpiresAt.toISOString(),
      },
    };
  }

  private normalizeIdentifier(identifier: string): NormalizedIdentifier {
    const value = identifier.trim();

    if (!value) {
      throw new BadRequestException('Identifier is required.');
    }

    if (value.includes('@')) {
      return {
        type: 'email',
        normalizedValue: value.toLowerCase(),
      };
    }

    const normalizedPhone = value.replace(/[^\d+]/g, '');

    if (normalizedPhone.length < 8) {
      throw new BadRequestException('Identifier format is invalid.');
    }

    return {
      type: 'phone',
      normalizedValue: normalizedPhone,
    };
  }

  private hashValue(value: string): string {
    return createHash('sha256').update(value).digest('hex');
  }

  private async findAccountById(accountId: string) {
    const account = await this.accounts.findById(accountId);

    if (!account) {
      throw new NotFoundException('Account not found.');
    }

    return account;
  }

  private extractBearerToken(authorizationHeader?: string): string {
    if (!authorizationHeader) {
      throw new UnauthorizedException('Missing authorization header.');
    }

    const [scheme, token] = authorizationHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
      throw new UnauthorizedException('Authorization header must use Bearer token format.');
    }

    return token;
  }
}
