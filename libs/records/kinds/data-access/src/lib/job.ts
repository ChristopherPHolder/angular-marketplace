import {
  JobLoader,
  JobRepository,
} from '@marketplace/entities/job/data-access';
import {
  JOB_KIND_OPTIONS,
  JOB_LEVEL_OPTIONS,
  JOB_STATUSES,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
  jobTitle,
} from '@marketplace/entities/job/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load jobs, and what is worth knowing about each. */
export const jobData = recordData<Job>({
  loader: JobLoader,
  repository: JobRepository,
  label: 'Job',
  failed: 'We couldn’t load the jobs',
  titleOf: jobTitle,
  sort: '-publishedAt',
  statuses: JOB_STATUSES,
  choices: {
    status: JOB_STATUSES,
    team: JOB_TEAM_OPTIONS,
    kind: JOB_KIND_OPTIONS,
    workplace: JOB_WORKPLACE_OPTIONS,
    level: JOB_LEVEL_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'payFrom', label: 'Pay from', kind: 'money' },
    { name: 'team', label: 'Team', kind: 'choice' },
  ],
});
