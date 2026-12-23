import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { RecallRepository } from '@marketplace/entities/recall/data-access';
import {
  Recall,
  RecallDraft,
  canRecallBecome,
  selectRecalls,
} from '@marketplace/entities/recall/model';
import { recallMother } from './recall.mother';

/**
 * Keeps recalls in memory and really lists, finds and changes them.
 * Tell it what there is with `setRecalls()`.
 */
@Service({ autoProvided: false })
export class RecallRepositoryFake
  implements Pick<RecallRepository, keyof RecallRepository>
{
  private items: readonly Recall[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setRecalls(items: readonly Recall[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getRecalls(): readonly Recall[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Recall>> {
    this.check();
    return selectRecalls(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Recall[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Recall> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no recall ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: RecallDraft): Promise<Recall> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = recallMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<RecallDraft>): Promise<Recall> {
    const before = await this.get(id);
    if (changes.status && !canRecallBecome(before, changes.status)) {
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

export function provideRecallRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RecallRepositoryFake,
    { provide: RecallRepository, useExisting: RecallRepositoryFake },
  ]);
}
