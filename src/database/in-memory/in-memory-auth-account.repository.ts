import { Injectable } from '@nestjs/common';

import type { AccountRecord, AuthAccountRepository } from '../../auth/auth.repository.js';

@Injectable()
export class InMemoryAuthAccountRepository implements AuthAccountRepository {
  private readonly accountsByIdentifier = new Map<string, AccountRecord>();

  async findByIdentifier(identifierValue: string): Promise<AccountRecord | undefined> {
    return this.accountsByIdentifier.get(identifierValue);
  }

  async findById(accountId: string): Promise<AccountRecord | undefined> {
    return [...this.accountsByIdentifier.values()].find((candidate) => candidate.accountId === accountId);
  }

  async create(account: AccountRecord): Promise<AccountRecord> {
    this.accountsByIdentifier.set(account.identifierValue, account);
    return account;
  }
}
