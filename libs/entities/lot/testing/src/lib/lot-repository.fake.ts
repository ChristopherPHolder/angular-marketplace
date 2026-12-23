import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { LotRepository } from '@marketplace/entities/lot/data-access';
import {
  Lot,
  LotDraft,
  canLotBecome,
  selectLots,
} from '@marketplace/entities/lot/model';
import { lotMother } from './lot.mother';

/**
 * Keeps lots in memory and really lists, finds and changes them.
 * Tell it what there is with `setLots()`.
 */
@Service({ autoProvided: false })
export class LotRepositoryFake
  implements Pick<LotRepository, keyof LotRepository>
{
  private items: readonly Lot[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setLots(items: readonly Lot[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getLots(): readonly Lot[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Lot>> {
    this.check();
    return selectLots(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Lot[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Lot> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no lot ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: LotDraft): Promise<Lot> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = lotMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<LotDraft>): Promise<Lot> {
    const before = await this.get(id);
    if (changes.status && !canLotBecome(before, changes.status)) {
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

export function provideLotRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    LotRepositoryFake,
    { provide: LotRepository, useExisting: LotRepositoryFake },
  ]);
}
