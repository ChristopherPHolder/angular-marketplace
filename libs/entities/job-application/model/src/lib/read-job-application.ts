import type {
  ApplicationAnswer,
  ApplicationInterview,
  ApplicationScore,
  JobApplication,
} from './job-application';
import {
  APPLICATION_INTERVIEW_KIND_OPTIONS,
  JOB_APPLICATION_SOURCE_OPTIONS,
  JOB_APPLICATION_STATUSES,
} from './job-application-options';
import { flag, listOf, moment, number, object, oneOf, text } from './readers';

const readApplicationAnswer = object<ApplicationAnswer>(
  {
    question: text,
    answer: text,
  },
  {},
);

const readApplicationInterview = object<ApplicationInterview>(
  {
    at: moment,
    kind: oneOf(APPLICATION_INTERVIEW_KIND_OPTIONS),
    withId: text,
    withName: text,
  },
  {},
);

const readApplicationScore = object<ApplicationScore>(
  {
    byId: text,
    byName: text,
    about: text,
    score: number,
  },
  {
    note: text,
  },
);

const read = object<JobApplication>(
  {
    id: text,
    status: oneOf(JOB_APPLICATION_STATUSES),
    jobId: text,
    jobName: text,
    name: text,
    email: text,
    answers: listOf(readApplicationAnswer),
    source: oneOf(JOB_APPLICATION_SOURCE_OPTIONS),
    mayKeep: flag,
    appliedAt: moment,
    updatedAt: moment,
    deleteAt: moment,
  },
  {
    phone: text,
    city: text,
    letter: text,
    fileName: text,
    interviews: listOf(readApplicationInterview),
    scores: listOf(readApplicationScore),
    reason: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readJobApplication(value: unknown): JobApplication | undefined {
  return read(value);
}
