import { Global, Module } from '@nestjs/common';

import {
  AUTH_ACCOUNT_REPOSITORY,
  AUTH_SESSION_REPOSITORY,
  MEMBERSHIPS_REPOSITORY,
  PRESENCE_REPOSITORY,
} from './database.tokens.js';
import { PostgresAuthAccountRepository } from './postgres/postgres-auth-account.repository.js';
import { PostgresAuthSessionRepository } from './postgres/postgres-auth-session.repository.js';
import { PostgresMembershipsRepository } from './postgres/postgres-memberships.repository.js';
import { PostgresPresenceRepository } from './postgres/postgres-presence.repository.js';
import { PostgresService } from './postgres/postgres.service.js';

@Global()
@Module({
  providers: [
    PostgresService,
    PostgresAuthAccountRepository,
    PostgresAuthSessionRepository,
    PostgresMembershipsRepository,
    PostgresPresenceRepository,
    {
      provide: AUTH_ACCOUNT_REPOSITORY,
      useExisting: PostgresAuthAccountRepository,
    },
    {
      provide: AUTH_SESSION_REPOSITORY,
      useExisting: PostgresAuthSessionRepository,
    },
    {
      provide: MEMBERSHIPS_REPOSITORY,
      useExisting: PostgresMembershipsRepository,
    },
    {
      provide: PRESENCE_REPOSITORY,
      useExisting: PostgresPresenceRepository,
    },
  ],
  exports: [
    AUTH_ACCOUNT_REPOSITORY,
    AUTH_SESSION_REPOSITORY,
    MEMBERSHIPS_REPOSITORY,
    PRESENCE_REPOSITORY,
  ],
})
export class DatabaseModule {}
