import type { Money } from '@marketplace/toolkit/money';
import type {
  JobKind,
  JobLevel,
  JobQuestionKind,
  JobStatus,
  JobTeam,
  JobWorkplace,
} from './job-options';

export interface JobQuestion {
  readonly id: string;
  readonly question: string;
  readonly kind: JobQuestionKind;
  readonly required: boolean;
}

/** One job, whichever source it comes from. */
export interface Job {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: JobStatus;
  readonly title: string;
  readonly team: JobTeam;
  readonly kind: JobKind;
  readonly workplace: JobWorkplace;
  readonly level: JobLevel;
  readonly city: string;
  readonly country: string;
  readonly summary: string;
  readonly about: string;
  readonly tasks: readonly string[];
  readonly skills: readonly string[];
  readonly offers: readonly string[];
  readonly payFrom: Money;
  readonly payTo: Money;
  /** In hours. */
  readonly hours: number;
  readonly questions: readonly JobQuestion[];
  readonly managerId: string;
  readonly managerName: string;
  readonly places: number;
  readonly applicants?: number;
  readonly startsAt?: string;
  readonly publishedAt?: string;
  readonly closesAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type JobDraft = Omit<
  Job,
  'id' | 'managerName' | 'applicants' | 'publishedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: JobStatus;
};
