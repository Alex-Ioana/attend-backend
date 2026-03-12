import { Module } from '@nestjs/common';

import { AdminModule } from './admin/admin.module.js';
import { AnalyticsModule } from './analytics/analytics.module.js';
import { AccountsModule } from './accounts/accounts.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from './config/config.module.js';
import { ContentModule } from './content/content.module.js';
import { CuratorsModule } from './curators/curators.module.js';
import { DatabaseModule } from './database/database.module.js';
import { HealthModule } from './health/health.module.js';
import { MembershipsModule } from './memberships/memberships.module.js';
import { PerksModule } from './perks/perks.module.js';
import { PresenceModule } from './presence/presence.module.js';
import { VenuesModule } from './venues/venues.module.js';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    HealthModule,
    AuthModule,
    AccountsModule,
    MembershipsModule,
    VenuesModule,
    CuratorsModule,
    PresenceModule,
    PerksModule,
    ContentModule,
    AnalyticsModule,
    AdminModule,
  ],
})
export class AppModule {}
