import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { AppRepository } from '@marketplace/entities/app/data-access';
import {
  App,
  AppDraft,
  canAppBecome,
  selectApps,
} from '@marketplace/entities/app/model';
import { appMother } from './app.mother';

/**
 * Keeps apps in memory and really lists, finds and changes them.
 * Tell it what there is with `setApps()`.
 */
@Service({ autoProvided: false })
export class AppRepositoryFake
  implements Pick<AppRepository, keyof AppRepository>
{
  private items: readonly App[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setApps(items: readonly App[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getApps(): readonly App[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<App>> {
    this.check();
    return selectApps(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly App[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<App> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no app ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: AppDraft): Promise<App> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = appMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<AppDraft>): Promise<App> {
    const before = await this.get(id);
    if (changes.status && !canAppBecome(before, changes.status)) {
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

export function provideAppRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AppRepositoryFake,
    { provide: AppRepository, useExisting: AppRepositoryFake },
  ]);
}
