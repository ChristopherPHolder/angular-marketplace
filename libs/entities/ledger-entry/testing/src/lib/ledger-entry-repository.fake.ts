import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { LedgerEntryRepository } from '@marketplace/entities/ledger-entry/data-access';
import {
  LedgerEntry,
  LedgerEntryDraft,
  canLedgerEntryBecome,
  selectLedgerEntries,
} from '@marketplace/entities/ledger-entry/model';
import { ledgerEntryMother } from './ledger-entry.mother';

/**
 * Keeps entries in memory and really lists, finds and changes them.
 * Tell it what there is with `setLedgerEntries()`.
 */
@Service({ autoProvided: false })
export class LedgerEntryRepositoryFake
  implements Pick<LedgerEntryRepository, keyof LedgerEntryRepository>
{
  private items: readonly LedgerEntry[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setLedgerEntries(items: readonly LedgerEntry[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getLedgerEntries(): readonly LedgerEntry[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<LedgerEntry>> {
    this.check();
    return selectLedgerEntries(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly LedgerEntry[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<LedgerEntry> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no entry ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: LedgerEntryDraft): Promise<LedgerEntry> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = ledgerEntryMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<LedgerEntryDraft>,
  ): Promise<LedgerEntry> {
    const before = await this.get(id);
    if (changes.status && !canLedgerEntryBecome(before, changes.status)) {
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

export function provideLedgerEntryRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    LedgerEntryRepositoryFake,
    { provide: LedgerEntryRepository, useExisting: LedgerEntryRepositoryFake },
  ]);
}
