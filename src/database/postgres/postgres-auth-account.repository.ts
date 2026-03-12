import { Injectable } from '@nestjs/common';

import type { AccountRecord, AuthAccountRepository } from '../../auth/auth.repository.js';
import { PostgresService } from './postgres.service.js';

interface AccountRow {
  id: string;
  identifier_type: 'email' | 'phone';
  identifier_value_normalized: string;
  password_hash: string;
  display_name: string | null;
}

@Injectable()
export class PostgresAuthAccountRepository implements AuthAccountRepository {
  constructor(private readonly postgres: PostgresService) {}

  async findByIdentifier(identifierValue: string): Promise<AccountRecord | undefined> {
    const result = await this.postgres.query<AccountRow>(
      `select a.id, ai.identifier_type, ai.identifier_value_normalized, ai.password_hash, pp.display_name
       from accounts a
       join account_identifiers ai on ai.account_id = a.id
       left join public_profiles pp on pp.account_id = a.id
       where ai.identifier_value_normalized = $1
       limit 1`,
      [identifierValue],
    );

    return result.rows[0] ? this.mapRow(result.rows[0]) : undefined;
  }

  async findById(accountId: string): Promise<AccountRecord | undefined> {
    const result = await this.postgres.query<AccountRow>(
      `select a.id, ai.identifier_type, ai.identifier_value_normalized, ai.password_hash, pp.display_name
       from accounts a
       join account_identifiers ai on ai.account_id = a.id
       left join public_profiles pp on pp.account_id = a.id
       where a.id = $1
       limit 1`,
      [accountId],
    );

    return result.rows[0] ? this.mapRow(result.rows[0]) : undefined;
  }

  async create(account: AccountRecord): Promise<AccountRecord> {
    await this.postgres.withClient(async (client) => {
      await client.query('begin');

      try {
        await client.query(
          `insert into accounts (id, status) values ($1, 'active')`,
          [account.accountId],
        );

        await client.query(
          `insert into account_identifiers (account_id, identifier_type, identifier_value_normalized, password_hash)
           values ($1, $2, $3, $4)`,
          [account.accountId, account.identifierType, account.identifierValue, account.passwordHash],
        );

        if (account.displayName) {
          await client.query(
            `insert into public_profiles (account_id, handle, display_name)
             values ($1, $2, $3)`,
            [account.accountId, `user_${account.accountId.slice(0, 8)}`, account.displayName],
          );
        }

        await client.query('commit');
      } catch (error) {
        await client.query('rollback');
        throw error;
      }
    });

    return account;
  }

  private mapRow(row: AccountRow): AccountRecord {
    return {
      accountId: row.id,
      identifierType: row.identifier_type,
      identifierValue: row.identifier_value_normalized,
      passwordHash: row.password_hash,
      displayName: row.display_name ?? undefined,
    };
  }
}
