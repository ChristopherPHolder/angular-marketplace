import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { TrainingRepository } from '@marketplace/entities/training/data-access';
import {
  Training,
  TrainingDraft,
  canTrainingBecome,
  selectTrainings,
} from '@marketplace/entities/training/model';
import { trainingMother } from './training.mother';

/**
 * Keeps trainings in memory and really lists, finds and changes them.
 * Tell it what there is with `setTrainings()`.
 */
@Service({ autoProvided: false })
export class TrainingRepositoryFake
  implements Pick<TrainingRepository, keyof TrainingRepository>
{
  private items: readonly Training[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setTrainings(items: readonly Training[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getTrainings(): readonly Training[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Training>> {
    this.check();
    return selectTrainings(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Training[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Training> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no training ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: TrainingDraft): Promise<Training> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = trainingMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<TrainingDraft>): Promise<Training> {
    const before = await this.get(id);
    if (changes.status && !canTrainingBecome(before, changes.status)) {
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

export function provideTrainingRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TrainingRepositoryFake,
    { provide: TrainingRepository, useExisting: TrainingRepositoryFake },
  ]);
}
