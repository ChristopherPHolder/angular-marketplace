import type { Job, JobQuestion } from './job';
import {
  JOB_KIND_OPTIONS,
  JOB_LEVEL_OPTIONS,
  JOB_QUESTION_KIND_OPTIONS,
  JOB_STATUSES,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
} from './job-options';
import {
  flag,
  listOf,
  moment,
  money,
  number,
  object,
  oneOf,
  text,
} from './readers';

const readJobQuestion = object<JobQuestion>(
  {
    id: text,
    question: text,
    kind: oneOf(JOB_QUESTION_KIND_OPTIONS),
    required: flag,
  },
  {},
);

const read = object<Job>(
  {
    id: text,
    status: oneOf(JOB_STATUSES),
    title: text,
    team: oneOf(JOB_TEAM_OPTIONS),
    kind: oneOf(JOB_KIND_OPTIONS),
    workplace: oneOf(JOB_WORKPLACE_OPTIONS),
    level: oneOf(JOB_LEVEL_OPTIONS),
    city: text,
    country: text,
    summary: text,
    about: text,
    tasks: listOf(text),
    skills: listOf(text),
    offers: listOf(text),
    payFrom: money,
    payTo: money,
    hours: number,
    questions: listOf(readJobQuestion),
    managerId: text,
    managerName: text,
    places: number,
    applicants: number,
  },
  {
    startsAt: moment,
    publishedAt: moment,
    closesAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readJob(value: unknown): Job | undefined {
  return read(value);
}
