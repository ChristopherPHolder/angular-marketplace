import {
  JobApplicationLoader,
  JobApplicationRepository,
} from '@marketplace/entities/job-application/data-access';
import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JOB_APPLICATION_STATUSES,
  JobApplication,
  jobApplicationTitle,
} from '@marketplace/entities/job-application/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load applicants, and what is worth knowing about each. */
export const jobApplicationData = recordData<JobApplication>({
  loader: JobApplicationLoader,
  repository: JobApplicationRepository,
  label: 'Applicant',
  failed: 'We couldn’t load the applicants',
  titleOf: jobApplicationTitle,
  sort: '-appliedAt',
  statuses: JOB_APPLICATION_STATUSES,
  choices: {
    status: JOB_APPLICATION_STATUSES,
    source: JOB_APPLICATION_SOURCE_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'source', label: 'Came from', kind: 'choice' },
    { name: 'appliedAt', label: 'Applied', kind: 'date' },
  ],
});
