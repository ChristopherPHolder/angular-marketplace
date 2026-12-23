import { Answers, FormValues } from '@marketplace/core/forms/util';
import { CaseDraft } from '@marketplace/entities/case/model';

/** What the page knows without asking. */
export interface CaseStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function caseDraftFrom(values: FormValues, from: CaseStart): CaseDraft {
  const answers = new Answers(values);
  return {
    subject: answers.text('subject'),
    text: answers.text('text'),
    topic: answers.choice('topic', 'account'),
    priority: 'low',
    openedById: from.personId,
  };
}
