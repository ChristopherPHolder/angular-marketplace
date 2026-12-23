import { ResourceRef, Service, Signal, computed, inject } from '@angular/core';
import {
  applicationOf,
  describeJob,
} from '@marketplace/company-site/careers/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { FormValues } from '@marketplace/core/forms/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { JobApplicationRepository } from '@marketplace/entities/job-application/data-access';
import { JobApplication } from '@marketplace/entities/job-application/model';
import { JobLoader } from '@marketplace/entities/job/data-access';
import { Job, isJobTaking } from '@marketplace/entities/job/model';

/** More than any company here looks for at once. */
const ALL = 100;

export interface OpenJobs {
  readonly jobs: Signal<readonly Job[]>;
  readonly isLoading: Signal<boolean>;
  readonly error: Signal<unknown>;
  reload(): void;
}

/** The jobs people can apply for, and how they do it. */
@Service()
export class Careers {
  private readonly loader = inject(JobLoader);
  private readonly applications = inject(JobApplicationRepository);
  private readonly market = inject(MarketStore);

  /**
   * All that somebody can still apply for, the newest first. Call it where
   * `inject()` works, like the others.
   */
  open(): OpenJobs {
    const loaded = this.loader.list(() => ({
      filters: { status: 'open' },
      sort: '-publishedAt',
      pageSize: ALL,
    }));
    return {
      jobs: computed(() =>
        loaded.hasValue()
          ? loaded.value().items.filter((job) => isJobTaking(job))
          : [],
      ),
      isLoading: loaded.isLoading,
      error: loaded.error,
      reload: () => loaded.reload(),
    };
  }

  /** One of them, also when it is taken by now. */
  job(id: () => string | undefined): ResourceRef<Job | undefined> {
    return this.loader.one(id);
  }

  /** The page is about this job, so it says so to search engines. */
  describe(job: ResourceRef<Job | undefined>): void {
    describePage(() => {
      if (!job.hasValue()) return { title: 'Job' };
      const found = job.value();
      if (!isJobTaking(found)) return { title: found.title, isPrivate: true };
      return {
        title: found.title,
        description: found.summary,
        structuredData: describeJob(found, this.market.configuration().name),
      };
    });
  }

  /** Search engines have nothing to look for in the form. */
  describeForm(job: ResourceRef<Job | undefined>): void {
    describePage(() => ({
      title: job.hasValue() ? job.value().title : 'Apply',
      isPrivate: true,
    }));
  }

  apply(job: Job, answers: FormValues): Promise<JobApplication> {
    return this.applications.create(applicationOf(job, answers));
  }
}
