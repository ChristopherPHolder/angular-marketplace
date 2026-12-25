import { ApiError, DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  applicationProblem,
  JOB_APPLICATION_KIND,
  JobApplication,
  JobApplicationDraft,
} from '@marketplace/entities/job-application/model';
import { isJobTaking, type Job } from '@marketplace/entities/job/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import {
  JobApplicationRecord,
  makeJobApplications,
} from './make-job-applications';

/** Applicants that live in memory. What people change stays until the server stops. */
export function createDemoJobApplicationSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<JobApplication, JobApplicationDraft> {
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
  const table = demo.tableOf(JOB_APPLICATION_KIND, makeJobApplications, settle);

  return demoSource<JobApplication, JobApplicationDraft, JobApplicationRecord>({
    kind: JOB_APPLICATION_KIND,
    table,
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
    problem: (after) => applicationProblem(after),
    made: (jobApplication) => {
      const jobs = demo.opened<Job>('job');
      const job = jobs?.get(jobApplication.jobId);
      if (job) jobs?.put({ ...job, applicants: (job.applicants ?? 0) + 1 });
    },
  });
}
