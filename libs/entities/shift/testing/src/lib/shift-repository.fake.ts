import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ShiftRepository } from '@marketplace/entities/shift/data-access';
import {
  Shift,
  ShiftDraft,
  canShiftBecome,
  selectShifts,
} from '@marketplace/entities/shift/model';
import { shiftMother } from './shift.mother';

/**
 * Keeps shifts in memory and really lists, finds and changes them.
 * Tell it what there is with `setShifts()`.
 */
@Service({ autoProvided: false })
export class ShiftRepositoryFake
  implements Pick<ShiftRepository, keyof ShiftRepository>
{
  private items: readonly Shift[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setShifts(items: readonly Shift[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getShifts(): readonly Shift[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Shift>> {
    this.check();
    return selectShifts(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Shift[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Shift> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no shift ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ShiftDraft): Promise<Shift> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = shiftMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ShiftDraft>): Promise<Shift> {
    const before = await this.get(id);
    if (changes.status && !canShiftBecome(before, changes.status)) {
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

export function provideShiftRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ShiftRepositoryFake,
    { provide: ShiftRepository, useExisting: ShiftRepositoryFake },
  ]);
}
