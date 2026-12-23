import { Answers, FormValues } from '@marketplace/core/forms/util';
import { RecallDraft } from '@marketplace/entities/recall/model';

/** What the page knows without asking. */
export interface RecallStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function recallDraftFrom(
  values: FormValues,
  from: RecallStart,
): RecallDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    risk: answers.choice('risk', 'low'),
    reason: answers.text('reason'),
    instructions: answers.has('instructions')
      ? answers.text('instructions')
      : undefined,
    remedy: answers.choice('remedy', 'refund'),
    batches: answers.list('batches'),
    sold: answers.has('sold') ? answers.number('sold') : undefined,
    itemId: '',
  };
}
