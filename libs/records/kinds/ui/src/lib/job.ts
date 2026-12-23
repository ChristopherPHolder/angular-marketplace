import {
  JobCard,
  JobHighlight,
  JobInspector,
  JobLabel,
  JobRow,
  JobWays,
} from '@marketplace/entities/job/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws jobs. */
export const jobViews: RecordViews = {
  input: 'job',
  inputs: 'jobs',
  ways: JobWays,
  row: JobRow,
  card: JobCard,
  label: JobLabel,
  inspector: JobInspector,
  looks: [JobLabel, JobHighlight, JobCard],
};
