import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { SeasonRepository } from '@marketplace/entities/season/data-access';
import {
  Season,
  SeasonDraft,
  canSeasonBecome,
  selectSeasons,
} from '@marketplace/entities/season/model';
import { seasonMother } from './season.mother';

/**
 * Keeps season tickets in memory and really lists, finds and changes them.
 * Tell it what there is with `setSeasons()`.
 */
@Service({ autoProvided: false })
export class SeasonRepositoryFake
  implements Pick<SeasonRepository, keyof SeasonRepository>
{
  private items: readonly Season[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setSeasons(items: readonly Season[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getSeasons(): readonly Season[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Season>> {
    this.check();
    return selectSeasons(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Season[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Season> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no season ticket ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: SeasonDraft): Promise<Season> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = seasonMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<SeasonDraft>): Promise<Season> {
    const before = await this.get(id);
    if (changes.status && !canSeasonBecome(before, changes.status)) {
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

export function provideSeasonRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SeasonRepositoryFake,
    { provide: SeasonRepository, useExisting: SeasonRepositoryFake },
  ]);
}
