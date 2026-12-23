import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { BankTransactionRepository } from '@marketplace/entities/bank-transaction/data-access';
import {
  BankTransaction,
  BankTransactionDraft,
  canBankTransactionBecome,
  selectBankTransactions,
} from '@marketplace/entities/bank-transaction/model';
import { bankTransactionMother } from './bank-transaction.mother';

/**
 * Keeps bank movements in memory and really lists, finds and changes them.
 * Tell it what there is with `setBankTransactions()`.
 */
@Service({ autoProvided: false })
export class BankTransactionRepositoryFake
  implements Pick<BankTransactionRepository, keyof BankTransactionRepository>
{
  private items: readonly BankTransaction[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setBankTransactions(items: readonly BankTransaction[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getBankTransactions(): readonly BankTransaction[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<BankTransaction>> {
    this.check();
    return selectBankTransactions(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly BankTransaction[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<BankTransaction> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no bank movement ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: BankTransactionDraft): Promise<BankTransaction> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = bankTransactionMother.build({
      status: 'new',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<BankTransactionDraft>,
  ): Promise<BankTransaction> {
    const before = await this.get(id);
    if (changes.status && !canBankTransactionBecome(before, changes.status)) {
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

export function provideBankTransactionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BankTransactionRepositoryFake,
    {
      provide: BankTransactionRepository,
      useExisting: BankTransactionRepositoryFake,
    },
  ]);
}
