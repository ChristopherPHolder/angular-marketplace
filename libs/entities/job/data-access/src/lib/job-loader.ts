import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Job } from '@marketplace/entities/job/model';
import { JobRepository } from './job-repository';

/** Loads jobs for a page, and follows what is asked for. */
@Service()
export class JobLoader extends KindLoader<Job> {
  protected readonly repository = inject(JobRepository);
}
