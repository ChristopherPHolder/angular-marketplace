import type {
  ApplicationInterviewKind,
  JobApplicationSource,
  JobApplicationStatus,
} from './job-application-options';

export interface ApplicationAnswer {
  readonly question: string;
  readonly answer: string;
}

export interface ApplicationInterview {
  readonly at: string;
  readonly kind: ApplicationInterviewKind;
  readonly withId: string;
  readonly withName: string;
}

export interface ApplicationScore {
  readonly byId: string;
  readonly byName: string;
  readonly about: string;
  readonly score: number;
  readonly note?: string;
}

/** One applicant, whichever source it comes from. */
export interface JobApplication {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: JobApplicationStatus;
  readonly jobId: string;
  readonly jobName: string;
  readonly name: string;
  readonly email: string;
  readonly phone?: string;
  readonly city?: string;
  readonly letter?: string;
  readonly fileName?: string;
  readonly answers: readonly ApplicationAnswer[];
  readonly source: JobApplicationSource;
  readonly interviews?: readonly ApplicationInterview[];
  readonly scores?: readonly ApplicationScore[];
  readonly reason?: string;
  readonly mayKeep: boolean;
  readonly appliedAt: string;
  readonly updatedAt: string;
  readonly deleteAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type JobApplicationDraft = Omit<
  JobApplication,
  'id' | 'jobName' | 'appliedAt' | 'updatedAt' | 'deleteAt' | 'status'
> & {
  /** Without it, a new one starts as `new`. */
  readonly status?: JobApplicationStatus;
};
