import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { AbsenceRepository } from '@marketplace/entities/absence/data-access';
import {
  Absence,
  AbsenceDraft,
  canAbsenceBecome,
  selectAbsences,
} from '@marketplace/entities/absence/model';
import { absenceMother } from './absence.mother';

/**
 * Keeps absences in memory and really lists, finds and changes them.
 * Tell it what there is with `setAbsences()`.
 */
@Service({ autoProvided: false })
export class AbsenceRepositoryFake
  implements Pick<AbsenceRepository, keyof AbsenceRepository>
{
  private items: readonly Absence[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setAbsences(items: readonly Absence[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getAbsences(): readonly Absence[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Absence>> {
    this.check();
    return selectAbsences(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Absence[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Absence> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no absence ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: AbsenceDraft): Promise<Absence> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = absenceMother.build({ status: 'asked', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<AbsenceDraft>): Promise<Absence> {
    const before = await this.get(id);
    if (changes.status && !canAbsenceBecome(before, changes.status)) {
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

export function provideAbsenceRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AbsenceRepositoryFake,
    { provide: AbsenceRepository, useExisting: AbsenceRepositoryFake },
  ]);
}
