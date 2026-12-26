import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { JobApplication } from '@marketplace/entities/job-application/model';
import { JobApplicationRepository } from './job-application-repository';

/** Loads applicants for a page, and follows what is asked for. */
@Service()
export class JobApplicationLoader extends KindLoader<JobApplication> {
  protected readonly repository = inject(JobApplicationRepository);
}
