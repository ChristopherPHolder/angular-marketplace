import { ResourceRef, Service, Signal, computed, inject } from '@angular/core';
import { describeJob } from '@marketplace/company-site/careers/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { describePage } from '@marketplace/core/seo/data-access';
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

/** The jobs people can apply for. */
@Service()
export class Careers {
  private readonly loader = inject(JobLoader);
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
}
