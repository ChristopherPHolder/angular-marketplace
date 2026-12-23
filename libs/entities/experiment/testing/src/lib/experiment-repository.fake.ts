import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ExperimentRepository } from '@marketplace/entities/experiment/data-access';
import {
  Experiment,
  ExperimentDraft,
  canExperimentBecome,
  selectExperiments,
} from '@marketplace/entities/experiment/model';
import { experimentMother } from './experiment.mother';

/**
 * Keeps experiments in memory and really lists, finds and changes them.
 * Tell it what there is with `setExperiments()`.
 */
@Service({ autoProvided: false })
export class ExperimentRepositoryFake
  implements Pick<ExperimentRepository, keyof ExperimentRepository>
{
  private items: readonly Experiment[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setExperiments(items: readonly Experiment[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getExperiments(): readonly Experiment[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Experiment>> {
    this.check();
    return selectExperiments(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Experiment[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Experiment> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no experiment ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ExperimentDraft): Promise<Experiment> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = experimentMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<ExperimentDraft>,
  ): Promise<Experiment> {
    const before = await this.get(id);
    if (changes.status && !canExperimentBecome(before, changes.status)) {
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

export function provideExperimentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ExperimentRepositoryFake,
    { provide: ExperimentRepository, useExisting: ExperimentRepositoryFake },
  ]);
}
