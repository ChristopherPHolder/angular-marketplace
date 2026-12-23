import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { LedgerAccountRepository } from '@marketplace/entities/ledger-account/data-access';
import {
  LedgerAccount,
  LedgerAccountDraft,
  canLedgerAccountBecome,
  selectLedgerAccounts,
} from '@marketplace/entities/ledger-account/model';
import { ledgerAccountMother } from './ledger-account.mother';

/**
 * Keeps accounts in the books in memory and really lists, finds and changes them.
 * Tell it what there is with `setLedgerAccounts()`.
 */
@Service({ autoProvided: false })
export class LedgerAccountRepositoryFake
  implements Pick<LedgerAccountRepository, keyof LedgerAccountRepository>
{
  private items: readonly LedgerAccount[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setLedgerAccounts(items: readonly LedgerAccount[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getLedgerAccounts(): readonly LedgerAccount[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<LedgerAccount>> {
    this.check();
    return selectLedgerAccounts(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly LedgerAccount[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<LedgerAccount> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found)
      throw new ApiError(404, `There is no account in the books ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: LedgerAccountDraft): Promise<LedgerAccount> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = ledgerAccountMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<LedgerAccountDraft>,
  ): Promise<LedgerAccount> {
    const before = await this.get(id);
    if (changes.status && !canLedgerAccountBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideLedgerAccountRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    LedgerAccountRepositoryFake,
    {
      provide: LedgerAccountRepository,
      useExisting: LedgerAccountRepositoryFake,
    },
  ]);
}
