import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideRecordHistoriesFake } from '@marketplace/core/activity/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import type { JobApplication } from '@marketplace/entities/job-application/model';
import {
  JobApplicationRepositoryFake,
  jobApplicationMother,
  provideJobApplicationRepositoryFake,
} from '@marketplace/entities/job-application/testing';
import type { Job } from '@marketplace/entities/job/model';
import {
  JobRepositoryFake,
  jobMother,
  provideJobRepositoryFake,
} from '@marketplace/entities/job/testing';

/** Who applied for what, and who looks at it. */
export interface HiringSeed {
  readonly applications?: readonly JobApplication[];
  readonly jobs?: readonly Job[];
  /** Without them, everything about applications. */
  readonly permissions?: readonly string[];
}

/** A market that hires, with a backend in memory: `provideHiringFakes({ applications: [] })`. */
export function provideHiringFakes({
  jobs = [
    jobMother.build({ id: 'demo:1', title: 'Bookkeeper', status: 'open' }),
  ],
  applications = jobApplicationMother.list(3, { jobId: 'demo:1' }),
  permissions = [
    'company-site.applications.view',
    'company-site.applications.manage',
  ],
}: HiringSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels', currency: 'EUR' }),
    provideSignedInUser({ id: 'demo:3', name: 'Noor Vale', permissions }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideApiClientFake(),
    provideRecordHistoriesFake(),
    provideJobRepositoryFake(),
    provideJobApplicationRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(JobRepositoryFake).setJobs(jobs);
      inject(JobApplicationRepositoryFake).setJobApplications(applications);
    }),
  ]);
}
