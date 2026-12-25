import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { JobApplicationRepository } from '@marketplace/entities/job-application/data-access';
import {
  JobApplication,
  JobApplicationDraft,
  JOB_APPLICATION_KIND,
} from '@marketplace/entities/job-application/model';
import { jobApplicationMother } from './job-application.mother';

/** Keeps applicants in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class JobApplicationRepositoryFake extends KindRepositoryFake<
  JobApplication,
  JobApplicationDraft
> {
  readonly kind = JOB_APPLICATION_KIND;
  protected readonly mother = jobApplicationMother;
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
