import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { JobApplicationRepository } from '@marketplace/entities/job-application/data-access';
import {
  JobApplication,
  JobApplicationDraft,
  canJobApplicationBecome,
  selectJobApplications,
} from '@marketplace/entities/job-application/model';
import { jobApplicationMother } from './job-application.mother';

/**
 * Keeps applicants in memory and really lists, finds and changes them.
 * Tell it what there is with `setJobApplications()`.
 */
@Service({ autoProvided: false })
export class JobApplicationRepositoryFake
  implements Pick<JobApplicationRepository, keyof JobApplicationRepository>
{
  private items: readonly JobApplication[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setJobApplications(items: readonly JobApplication[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getJobApplications(): readonly JobApplication[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<JobApplication>> {
    this.check();
    return selectJobApplications(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly JobApplication[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<JobApplication> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no applicant ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: JobApplicationDraft): Promise<JobApplication> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = jobApplicationMother.build({ status: 'new', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<JobApplicationDraft>,
  ): Promise<JobApplication> {
    const before = await this.get(id);
    if (changes.status && !canJobApplicationBecome(before, changes.status)) {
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

export function provideJobApplicationRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    JobApplicationRepositoryFake,
    {
      provide: JobApplicationRepository,
      useExisting: JobApplicationRepositoryFake,
    },
  ]);
}
