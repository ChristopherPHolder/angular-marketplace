import {
  JobApplicationCard,
  JobApplicationHighlight,
  JobApplicationInspector,
  JobApplicationLabel,
  JobApplicationRow,
  JobApplicationWays,
} from '@marketplace/entities/job-application/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws applicants. */
export const jobApplicationViews: RecordViews = {
  input: 'jobApplication',
  inputs: 'jobApplications',
  ways: JobApplicationWays,
  row: JobApplicationRow,
  card: JobApplicationCard,
  label: JobApplicationLabel,
  inspector: JobApplicationInspector,
  looks: [JobApplicationLabel, JobApplicationHighlight, JobApplicationCard],
};
