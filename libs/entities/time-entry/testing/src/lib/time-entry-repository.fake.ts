import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { TimeEntryRepository } from '@marketplace/entities/time-entry/data-access';
import {
  TimeEntry,
  TimeEntryDraft,
  canTimeEntryBecome,
  selectTimeEntries,
} from '@marketplace/entities/time-entry/model';
import { timeEntryMother } from './time-entry.mother';

/**
 * Keeps time entries in memory and really lists, finds and changes them.
 * Tell it what there is with `setTimeEntries()`.
 */
@Service({ autoProvided: false })
export class TimeEntryRepositoryFake
  implements Pick<TimeEntryRepository, keyof TimeEntryRepository>
{
  private items: readonly TimeEntry[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setTimeEntries(items: readonly TimeEntry[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getTimeEntries(): readonly TimeEntry[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<TimeEntry>> {
    this.check();
    return selectTimeEntries(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly TimeEntry[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<TimeEntry> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no time entry ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: TimeEntryDraft): Promise<TimeEntry> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = timeEntryMother.build({ status: 'running', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<TimeEntryDraft>,
  ): Promise<TimeEntry> {
    const before = await this.get(id);
    if (changes.status && !canTimeEntryBecome(before, changes.status)) {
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

export function provideTimeEntryRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TimeEntryRepositoryFake,
    { provide: TimeEntryRepository, useExisting: TimeEntryRepositoryFake },
  ]);
}
