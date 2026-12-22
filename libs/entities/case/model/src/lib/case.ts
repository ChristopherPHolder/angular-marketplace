import type { CasePriority, CaseStatus, CaseTopic } from './case-options';

/** One case, whichever source it comes from. */
export interface Case {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CaseStatus;
  readonly number: string;
  readonly subject: string;
  readonly text: string;
  readonly topic: CaseTopic;
  readonly priority: CasePriority;
  readonly openedById: string;
  readonly openedByName: string;
  readonly assigneeId?: string;
  readonly assigneeName?: string;
  readonly conversationId?: string;
  readonly conversationName?: string;
  readonly satisfaction?: number;
  readonly openedAt: string;
  readonly updatedAt: string;
  readonly answerBy?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CaseDraft = Omit<
  Case,
  | 'id'
  | 'number'
  | 'openedByName'
  | 'assigneeName'
  | 'conversationName'
  | 'openedAt'
  | 'updatedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `new`. */
  readonly status?: CaseStatus;
};
