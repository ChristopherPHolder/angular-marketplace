import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  JobApplication,
  JobApplicationDraft,
  JOB_APPLICATION_KIND,
} from '@marketplace/entities/job-application/model';

/** The applicants of the current market, from our own backend. */
@Service()
export class JobApplicationRepository extends KindRepository<
  JobApplication,
  JobApplicationDraft
> {
  readonly kind = JOB_APPLICATION_KIND;
}
