import { Answers, FormValues } from '@marketplace/core/forms/util';
import { DocumentDraft } from '@marketplace/entities/document/model';

/** What the page knows without asking. */
export interface DocumentStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function documentDraftFrom(
  values: FormValues,
  from: DocumentStart,
): DocumentDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    kind: answers.choice('kind', 'contract'),
    visibility: answers.has('visibility')
      ? answers.choice('visibility', 'certain')
      : undefined,
    summary: answers.has('summary') ? answers.text('summary') : undefined,
    text: answers.has('text') ? answers.text('text') : undefined,
    fileName: answers.has('fileName') ? answers.text('fileName') : undefined,
    aboutKind: answers.has('aboutKind')
      ? answers.choice('aboutKind', 'item')
      : undefined,
    aboutId: answers.has('aboutId') ? answers.text('aboutId') : undefined,
    amount: answers.has('amount')
      ? answers.money('amount', from.currency)
      : undefined,
    startsAt: answers.has('startsAt') ? answers.text('startsAt') : undefined,
    endsAt: answers.has('endsAt') ? answers.text('endsAt') : undefined,
    keepUntil: answers.has('keepUntil') ? answers.text('keepUntil') : undefined,
  };
}
