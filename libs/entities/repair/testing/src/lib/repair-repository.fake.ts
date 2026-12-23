import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { RepairRepository } from '@marketplace/entities/repair/data-access';
import {
  Repair,
  RepairDraft,
  canRepairBecome,
  selectRepairs,
} from '@marketplace/entities/repair/model';
import { repairMother } from './repair.mother';

/**
 * Keeps repairs in memory and really lists, finds and changes them.
 * Tell it what there is with `setRepairs()`.
 */
@Service({ autoProvided: false })
export class RepairRepositoryFake
  implements Pick<RepairRepository, keyof RepairRepository>
{
  private items: readonly Repair[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setRepairs(items: readonly Repair[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getRepairs(): readonly Repair[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Repair>> {
    this.check();
    return selectRepairs(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Repair[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Repair> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no repair ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: RepairDraft): Promise<Repair> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = repairMother.build({ status: 'received', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<RepairDraft>): Promise<Repair> {
    const before = await this.get(id);
    if (changes.status && !canRepairBecome(before, changes.status)) {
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

export function provideRepairRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RepairRepositoryFake,
    { provide: RepairRepository, useExisting: RepairRepositoryFake },
  ]);
}
