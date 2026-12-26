import type { QuestionStatus } from './question-options';

/** One question, whichever source it comes from. */
export interface Question {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: QuestionStatus;
  readonly text: string;
  readonly askedById: string;
  readonly askedByName: string;
  readonly listingId: string;
  readonly listingName: string;
  readonly answer?: string;
  readonly answeredById?: string;
  readonly answeredByName?: string;
  readonly helpful: number;
  readonly askedAt: string;
  readonly answeredAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type QuestionDraft = Omit<
  Question,
  | 'id'
  | 'askedByName'
  | 'listingName'
  | 'answeredByName'
  | 'helpful'
  | 'askedAt'
  | 'answeredAt'
  | 'status'
> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: QuestionStatus;
  /** The market counts and dates, nobody fills it in. */
  readonly helpful?: number;
  readonly answeredAt?: string;
};
