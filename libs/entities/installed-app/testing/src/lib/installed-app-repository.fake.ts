import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { InstalledAppRepository } from '@marketplace/entities/installed-app/data-access';
import {
  InstalledApp,
  InstalledAppDraft,
  canInstalledAppBecome,
  selectInstalledApps,
} from '@marketplace/entities/installed-app/model';
import { installedAppMother } from './installed-app.mother';

/**
 * Keeps installed apps in memory and really lists, finds and changes them.
 * Tell it what there is with `setInstalledApps()`.
 */
@Service({ autoProvided: false })
export class InstalledAppRepositoryFake
  implements Pick<InstalledAppRepository, keyof InstalledAppRepository>
{
  private items: readonly InstalledApp[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setInstalledApps(items: readonly InstalledApp[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getInstalledApps(): readonly InstalledApp[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<InstalledApp>> {
    this.check();
    return selectInstalledApps(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly InstalledApp[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<InstalledApp> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no installed app ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: InstalledAppDraft): Promise<InstalledApp> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = installedAppMother.build({
      status: 'active',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<InstalledAppDraft>,
  ): Promise<InstalledApp> {
    const before = await this.get(id);
    if (changes.status && !canInstalledAppBecome(before, changes.status)) {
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

export function provideInstalledAppRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    InstalledAppRepositoryFake,
    {
      provide: InstalledAppRepository,
      useExisting: InstalledAppRepositoryFake,
    },
  ]);
}
