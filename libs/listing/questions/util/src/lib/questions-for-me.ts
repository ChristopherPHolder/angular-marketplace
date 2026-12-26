import type { Question } from '@marketplace/entities/question/model';

/** What the market answers somebody who asks what they still have to answer. */
export interface QuestionsForMe {
  /** The shop they answer for. Missing when they don’t sell. */
  readonly sellerId?: string;
  /** Whoever has waited longest comes first. */
  readonly waiting: readonly Question[];
}
