import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';

/** What a form about document starts with. */
export function documentAnswers(document: Document): FormValues {
  return {
    title: document.title,
    kind: document.kind,
    visibility: document.visibility,
    summary: document.summary,
    text: document.text,
    fileName: document.fileName,
    aboutKind: document.aboutKind,
    aboutId: document.aboutId,
    amount: document.amount?.amount,
    startsAt: document.startsAt?.slice(0, 10),
    endsAt: document.endsAt?.slice(0, 10),
    keepUntil: document.keepUntil?.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function documentChangesFrom(
  values: FormValues,
  currency: string,
): Partial<DocumentDraft> {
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
      ? answers.money('amount', currency)
      : undefined,
    startsAt: answers.has('startsAt') ? answers.text('startsAt') : undefined,
    endsAt: answers.has('endsAt') ? answers.text('endsAt') : undefined,
    keepUntil: answers.has('keepUntil') ? answers.text('keepUntil') : undefined,
  };
}
