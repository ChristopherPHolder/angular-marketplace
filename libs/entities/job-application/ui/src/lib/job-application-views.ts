import { KindViews } from '@marketplace/core/kinds/util';
import {
  JobApplication,
  JOB_APPLICATION_KIND,
} from '@marketplace/entities/job-application/model';
import { JobApplicationHighlight } from './job-application-highlight/job-application-highlight';

/** What only applicants have, for the views and pages that all kinds share. */
export const JOB_APPLICATION_VIEWS: KindViews<JobApplication> = {
  kind: JOB_APPLICATION_KIND,
  highlight: JobApplicationHighlight,
};
