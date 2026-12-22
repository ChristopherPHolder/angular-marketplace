import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { GuideRepository } from '@marketplace/entities/guide/data-access';
import {
  Guide,
  GuideDraft,
  canGuideBecome,
  selectGuides,
} from '@marketplace/entities/guide/model';
import { guideMother } from './guide.mother';

/**
 * Keeps guides in memory and really lists, finds and changes them.
 * Tell it what there is with `setGuides()`.
 */
@Service({ autoProvided: false })
export class GuideRepositoryFake
  implements Pick<GuideRepository, keyof GuideRepository>
{
  private items: readonly Guide[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setGuides(items: readonly Guide[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getGuides(): readonly Guide[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Guide>> {
    this.check();
    return selectGuides(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Guide[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Guide> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no guide ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: GuideDraft): Promise<Guide> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = guideMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<GuideDraft>): Promise<Guide> {
    const before = await this.get(id);
    if (changes.status && !canGuideBecome(before, changes.status)) {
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

export function provideGuideRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    GuideRepositoryFake,
    { provide: GuideRepository, useExisting: GuideRepositoryFake },
  ]);
}
