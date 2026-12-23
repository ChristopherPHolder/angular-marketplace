import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { ApiError } from '@marketplace/core/api/util';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { JobApplicationSource } from '@marketplace/entities/job-application/contract';
import {
  JobApplication,
  JobApplicationDraft,
  canJobApplicationBecome,
  jobApplicationTitle,
  selectJobApplications,
  applicationProblem,
} from '@marketplace/entities/job-application/model';
import { isJobTaking, type Job } from '@marketplace/entities/job/model';
import {
  JobApplicationRecord,
  makeJobApplications,
} from './make-job-applications';

/** Applicants that live in memory. What people change stays until the server stops. */
export function createDemoJobApplicationSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): JobApplicationSource {
  const demo = connection.market(market);

  const settle = (item: JobApplicationRecord): JobApplication => ({
    ...item,
    jobName: demo.nameOf('job', item.jobId),
    interviews: item.interviews?.map((one) => ({
      ...one,
      withName: demo.nameOf('user', one.withId),
    })),
    scores: item.scores?.map((one) => ({
      ...one,
      byName: demo.nameOf('user', one.byId),
    })),
    deleteAt: new Date(
      Date.parse(item.appliedAt) + (item.mayKeep ? 730 : 180) * 86_400_000,
    ).toISOString(),
  });
  const table = demo.table<JobApplication>(
    'job-application',
    jobApplicationTitle,
    (start, chance) => makeJobApplications(start, chance).map(settle),
  );

  return demoSource<JobApplication, JobApplicationDraft, JobApplicationRecord>({
    label: 'applicant',
    table,
    select: selectJobApplications,
    begin: (draft, id) => ({
      status: 'new',
      appliedAt: demo.at(0),
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),
    check: (draft) => {
      const wanted = demo.opened<Job>('job')?.get(draft.jobId);
      if (wanted && !isJobTaking(wanted, demo.now()))
        throw new ApiError(409, 'Nobody can apply for this job any more');
    },
    canBecome: canJobApplicationBecome,
    problem: (after) => applicationProblem(after),
    made: (jobApplication) => {
      const jobs = demo.opened<Job>('job');
      const job = jobs?.get(jobApplication.jobId);
      if (job) jobs?.put({ ...job, applicants: (job.applicants ?? 0) + 1 });
    },
  });
}
