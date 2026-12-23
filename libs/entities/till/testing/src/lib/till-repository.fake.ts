import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { TillRepository } from '@marketplace/entities/till/data-access';
import {
  Till,
  TillDraft,
  canTillBecome,
  selectTills,
} from '@marketplace/entities/till/model';
import { tillMother } from './till.mother';

/**
 * Keeps tills in memory and really lists, finds and changes them.
 * Tell it what there is with `setTills()`.
 */
@Service({ autoProvided: false })
export class TillRepositoryFake
  implements Pick<TillRepository, keyof TillRepository>
{
  private items: readonly Till[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setTills(items: readonly Till[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getTills(): readonly Till[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Till>> {
    this.check();
    return selectTills(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Till[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Till> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no till ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: TillDraft): Promise<Till> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = tillMother.build({ status: 'closed', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<TillDraft>): Promise<Till> {
    const before = await this.get(id);
    if (changes.status && !canTillBecome(before, changes.status)) {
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

export function provideTillRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TillRepositoryFake,
    { provide: TillRepository, useExisting: TillRepositoryFake },
  ]);
}
