import { Injectable } from '@nestjs/common';

import type { AuthSessionRecord, AuthSessionRepository } from '../../auth/auth.repository.js';
import { PostgresService } from './postgres.service.js';

interface SessionRow {
  account_id: string;
  refresh_token: string;
  refresh_token_expires_at: Date;
  access_token: string;
  access_token_expires_at: Date;
}

@Injectable()
export class PostgresAuthSessionRepository implements AuthSessionRepository {
  constructor(private readonly postgres: PostgresService) {}

  async save(session: AuthSessionRecord): Promise<void> {
    await this.postgres.query(
      `insert into auth_sessions (refresh_token, account_id, access_token, access_token_expires_at, refresh_token_expires_at)
       values ($1, $2, $3, $4, $5)
       on conflict (refresh_token)
       do update set
         account_id = excluded.account_id,
         access_token = excluded.access_token,
         access_token_expires_at = excluded.access_token_expires_at,
         refresh_token_expires_at = excluded.refresh_token_expires_at`,
      [
        session.refreshToken,
        session.accountId,
        session.accessToken,
        session.accessTokenExpiresAt,
        session.refreshTokenExpiresAt,
      ],
    );
  }

  async findByRefreshToken(refreshToken: string): Promise<AuthSessionRecord | undefined> {
    const result = await this.postgres.query<SessionRow>(
      `select account_id, refresh_token, refresh_token_expires_at, access_token, access_token_expires_at
       from auth_sessions
       where refresh_token = $1
       limit 1`,
      [refreshToken],
    );

    return result.rows[0] ? this.mapRow(result.rows[0]) : undefined;
  }

  async findByAccessToken(accessToken: string): Promise<AuthSessionRecord | undefined> {
    const result = await this.postgres.query<SessionRow>(
      `select account_id, refresh_token, refresh_token_expires_at, access_token, access_token_expires_at
       from auth_sessions
       where access_token = $1
       limit 1`,
      [accessToken],
    );

    return result.rows[0] ? this.mapRow(result.rows[0]) : undefined;
  }

  async deleteByRefreshToken(refreshToken: string): Promise<void> {
    await this.postgres.query(`delete from auth_sessions where refresh_token = $1`, [refreshToken]);
  }

  private mapRow(row: SessionRow): AuthSessionRecord {
    return {
      accountId: row.account_id,
      refreshToken: row.refresh_token,
      refreshTokenExpiresAt: new Date(row.refresh_token_expires_at),
      accessToken: row.access_token,
      accessTokenExpiresAt: new Date(row.access_token_expires_at),
    };
  }
}
