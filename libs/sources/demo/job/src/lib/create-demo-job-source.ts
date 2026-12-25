import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Job,
  JOB_KIND,
  JobDraft,
  jobProblem,
} from '@marketplace/entities/job/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { JobRecord, makeJobs } from './make-jobs';

/** Jobs that live in memory. What people change stays until the server stops. */
export function createDemoJobSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Job, JobDraft> {
  const demo = connection.market(market);

  const settle = (item: JobRecord): Job => ({
    ...item,
    managerName: demo.nameOf('user', item.managerId),
    publishedAt:
      item.publishedAt ?? (item.status === 'open' ? demo.at(0) : undefined),
  });
  const table = demo.tableOf(JOB_KIND, makeJobs, settle);

  return demoSource<Job, JobDraft, JobRecord>({
    kind: JOB_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,
    problem: (after) => jobProblem(after),
  });
}
