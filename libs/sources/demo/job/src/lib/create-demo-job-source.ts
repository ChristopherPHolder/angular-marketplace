import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { JobSource } from '@marketplace/entities/job/contract';
import {
  Job,
  JobDraft,
  canJobBecome,
  jobTitle,
  selectJobs,
  jobProblem,
} from '@marketplace/entities/job/model';

import { JobRecord, makeJobs } from './make-jobs';

/** Jobs that live in memory. What people change stays until the server stops. */
export function createDemoJobSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): JobSource {
  const demo = connection.market(market);

  const settle = (item: JobRecord): Job => ({
    ...item,
    managerName: demo.nameOf('user', item.managerId),
    publishedAt:
      item.publishedAt ?? (item.status === 'open' ? demo.at(0) : undefined),
  });
  const table = demo.table<Job>('job', jobTitle, (start, chance) =>
    makeJobs(start, chance).map(settle),
  );

  return demoSource<Job, JobDraft, JobRecord>({
    label: 'job',
    table,
    select: selectJobs,
    begin: (draft, id) => ({ status: 'draft', applicants: 0, ...draft, id }),
    settle,

    canBecome: canJobBecome,
    problem: (after) => jobProblem(after),
  });
}
