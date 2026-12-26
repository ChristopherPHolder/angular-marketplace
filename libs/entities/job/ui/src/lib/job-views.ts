import { KindViews } from '@marketplace/core/kinds/util';
import { Job, JOB_KIND } from '@marketplace/entities/job/model';
import { JobHighlight } from './job-highlight/job-highlight';

/** What only jobs have, for the views and pages that all kinds share. */
export const JOB_VIEWS: KindViews<Job> = {
  kind: JOB_KIND,
  highlight: JobHighlight,
};
