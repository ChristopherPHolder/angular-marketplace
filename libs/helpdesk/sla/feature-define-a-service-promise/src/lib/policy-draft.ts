import { Answers, FormValues } from '@marketplace/core/forms/util';
import { PolicyDraft } from '@marketplace/entities/policy/model';

/** What the page knows without asking. */
export interface PolicyStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function policyDraftFrom(
  values: FormValues,
  from: PolicyStart,
): PolicyDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    area: answers.choice('area', 'selling'),
    summary: answers.text('summary'),
    effectiveAt: answers.day('effectiveAt'),
    reviewAt: answers.has('reviewAt') ? answers.text('reviewAt') : undefined,
    ownerId: from.personId,
  };
}
