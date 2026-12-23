import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ReleaseRepository } from '@marketplace/entities/release/data-access';
import {
  Release,
  ReleaseDraft,
  canReleaseBecome,
  selectReleases,
} from '@marketplace/entities/release/model';
import { releaseMother } from './release.mother';

/**
 * Keeps releases in memory and really lists, finds and changes them.
 * Tell it what there is with `setReleases()`.
 */
@Service({ autoProvided: false })
export class ReleaseRepositoryFake
  implements Pick<ReleaseRepository, keyof ReleaseRepository>
{
  private items: readonly Release[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setReleases(items: readonly Release[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getReleases(): readonly Release[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Release>> {
    this.check();
    return selectReleases(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Release[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Release> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no release ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ReleaseDraft): Promise<Release> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = releaseMother.build({ status: 'planned', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ReleaseDraft>): Promise<Release> {
    const before = await this.get(id);
    if (changes.status && !canReleaseBecome(before, changes.status)) {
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

export function provideReleaseRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ReleaseRepositoryFake,
    { provide: ReleaseRepository, useExisting: ReleaseRepositoryFake },
  ]);
}
