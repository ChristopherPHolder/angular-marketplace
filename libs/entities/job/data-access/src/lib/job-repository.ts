import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Job, JobDraft, JOB_KIND } from '@marketplace/entities/job/model';

/** The jobs of the current market, from our own backend. */
@Service()
export class JobRepository extends KindRepository<Job, JobDraft> {
  readonly kind = JOB_KIND;
}
