import { Injectable } from '@nestjs/common';

import type { AuthSessionRecord, AuthSessionRepository } from '../../auth/auth.repository.js';

@Injectable()
export class InMemoryAuthSessionRepository implements AuthSessionRepository {
  private readonly refreshSessions = new Map<string, AuthSessionRecord>();
  private readonly accessSessions = new Map<string, AuthSessionRecord>();

  async save(session: AuthSessionRecord): Promise<void> {
    this.refreshSessions.set(session.refreshToken, session);
    this.accessSessions.set(session.accessToken, session);
  }

  async findByRefreshToken(refreshToken: string): Promise<AuthSessionRecord | undefined> {
    return this.refreshSessions.get(refreshToken);
  }

  async findByAccessToken(accessToken: string): Promise<AuthSessionRecord | undefined> {
    return this.accessSessions.get(accessToken);
  }

  async deleteByRefreshToken(refreshToken: string): Promise<void> {
    const session = this.refreshSessions.get(refreshToken);

    if (!session) {
      return;
    }

    this.refreshSessions.delete(refreshToken);
    this.accessSessions.delete(session.accessToken);
  }
}
