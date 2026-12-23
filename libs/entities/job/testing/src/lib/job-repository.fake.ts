import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { JobRepository } from '@marketplace/entities/job/data-access';
import {
  Job,
  JobDraft,
  canJobBecome,
  selectJobs,
} from '@marketplace/entities/job/model';
import { jobMother } from './job.mother';

/**
 * Keeps jobs in memory and really lists, finds and changes them.
 * Tell it what there is with `setJobs()`.
 */
@Service({ autoProvided: false })
export class JobRepositoryFake
  implements Pick<JobRepository, keyof JobRepository>
{
  private items: readonly Job[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setJobs(items: readonly Job[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getJobs(): readonly Job[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Job>> {
    this.check();
    return selectJobs(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Job[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Job> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no job ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: JobDraft): Promise<Job> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = jobMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<JobDraft>): Promise<Job> {
    const before = await this.get(id);
    if (changes.status && !canJobBecome(before, changes.status)) {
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

export function provideJobRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    JobRepositoryFake,
    { provide: JobRepository, useExisting: JobRepositoryFake },
  ]);
}
