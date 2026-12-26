import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { JobRepository } from '@marketplace/entities/job/data-access';
import { Job, JobDraft, JOB_KIND } from '@marketplace/entities/job/model';
import { jobMother } from './job.mother';

/** Keeps jobs in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class JobRepositoryFake extends KindRepositoryFake<Job, JobDraft> {
  readonly kind = JOB_KIND;
  protected readonly mother = jobMother;
}

export function provideJobRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    JobRepositoryFake,
    { provide: JobRepository, useExisting: JobRepositoryFake },
  ]);
}
