import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { SyncRunRepository } from '@marketplace/entities/sync-run/data-access';
import {
  SyncRun,
  SyncRunDraft,
  canSyncRunBecome,
  selectSyncRuns,
} from '@marketplace/entities/sync-run/model';
import { syncRunMother } from './sync-run.mother';

/**
 * Keeps sync runs in memory and really lists, finds and changes them.
 * Tell it what there is with `setSyncRuns()`.
 */
@Service({ autoProvided: false })
export class SyncRunRepositoryFake
  implements Pick<SyncRunRepository, keyof SyncRunRepository>
{
  private items: readonly SyncRun[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setSyncRuns(items: readonly SyncRun[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getSyncRuns(): readonly SyncRun[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<SyncRun>> {
    this.check();
    return selectSyncRuns(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly SyncRun[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<SyncRun> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no sync run ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: SyncRunDraft): Promise<SyncRun> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = syncRunMother.build({ status: 'running', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<SyncRunDraft>): Promise<SyncRun> {
    const before = await this.get(id);
    if (changes.status && !canSyncRunBecome(before, changes.status)) {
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

export function provideSyncRunRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SyncRunRepositoryFake,
    { provide: SyncRunRepository, useExisting: SyncRunRepositoryFake },
  ]);
}
