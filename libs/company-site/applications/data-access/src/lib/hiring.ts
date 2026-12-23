import { ResourceRef, Service, inject, signal } from '@angular/core';
import { RecordHistories } from '@marketplace/core/activity/util';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  JobApplicationLoader,
  JobApplicationRepository,
} from '@marketplace/entities/job-application/data-access';
import {
  ApplicationInterview,
  ApplicationScore,
  JobApplication,
  JobApplicationStatus,
} from '@marketplace/entities/job-application/model';
import {
  JobLoader,
  JobRepository,
} from '@marketplace/entities/job/data-access';
import { Job, JobDraft, JobStatus } from '@marketplace/entities/job/model';

/** What was decided, why, and what the applicant reads. */
export interface HiringDecision {
  readonly value: JobApplicationStatus;
  readonly reason?: string;
  readonly words?: string;
}

/** Everybody who applied, and the jobs they applied for. */
@Service()
export class Hiring {
  private readonly applications = inject(JobApplicationLoader);
  private readonly applicationRepository = inject(JobApplicationRepository);
  private readonly jobLoader = inject(JobLoader);
  private readonly jobRepository = inject(JobRepository);
  private readonly histories = inject(RecordHistories);
  private readonly version = signal(0);

  /** Call it where `inject()` works, like the others that load. */
  applicants(
    request: () => ListRequest | undefined,
  ): ResourceRef<Page<JobApplication> | undefined> {
    return reloadOn(this.applications.list(request), this.version);
  }

  applicant(
    id: () => string | undefined,
  ): ResourceRef<JobApplication | undefined> {
    return this.applications.one(id);
  }

  jobs(
    request: () => ListRequest | undefined = () => ({
      sort: '-publishedAt',
      pageSize: 100,
    }),
  ): ResourceRef<Page<Job> | undefined> {
    return reloadOn(this.jobLoader.list(request), this.version);
  }

  job(id: () => string | undefined): ResourceRef<Job | undefined> {
    return this.jobLoader.one(id);
  }

  /** What the applicant will read stays with the application, for whoever asks later. */
  async decide(
    { id }: JobApplication,
    { value, reason, words }: HiringDecision,
  ): Promise<JobApplication> {
    const changed = await this.applicationRepository.change(id, {
      status: value,
      ...(reason && { reason }),
    });
    if (words)
      await this.histories.say({ entities: 'job-applications', id }, words);
    this.refresh();
    return changed;
  }

  /** Everybody has one opinion for each question: a new one takes the place of the old one. */
  async score(
    { id, scores = [] }: JobApplication,
    mine: readonly ApplicationScore[],
  ): Promise<JobApplication> {
    const isMine = (other: ApplicationScore) =>
      mine.some(
        ({ byId, about }) => byId === other.byId && about === other.about,
      );
    return this.change(id, {
      scores: [...scores.filter((other) => !isMine(other)), ...mine],
    });
  }

  async plan(
    { id, interviews = [] }: JobApplication,
    interview: ApplicationInterview,
  ): Promise<JobApplication> {
    return this.change(id, {
      interviews: [...interviews, interview].sort((one, other) =>
        one.at.localeCompare(other.at),
      ),
    });
  }

  async cancel(
    { id, interviews = [] }: JobApplication,
    interview: ApplicationInterview,
  ): Promise<JobApplication> {
    return this.change(id, {
      interviews: interviews.filter((other) => other !== interview),
    });
  }

  async saveJob(draft: JobDraft, id?: string): Promise<Job> {
    const job = id
      ? await this.jobRepository.change(id, draft)
      : await this.jobRepository.create(draft);
    this.refresh();
    return job;
  }

  async moveJob({ id }: Job, status: JobStatus): Promise<Job> {
    const job = await this.jobRepository.change(id, { status });
    this.refresh();
    return job;
  }

  private async change(
    id: string,
    changes: Parameters<JobApplicationRepository['change']>[1],
  ): Promise<JobApplication> {
    const changed = await this.applicationRepository.change(id, changes);
    this.refresh();
    return changed;
  }

  /** Lists that are open load again. */
  private refresh(): void {
    this.version.update((version) => version + 1);
  }
}
