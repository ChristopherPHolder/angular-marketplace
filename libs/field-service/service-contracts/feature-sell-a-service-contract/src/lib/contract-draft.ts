import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ContractDraft } from '@marketplace/entities/contract/model';

/** What the page knows without asking. */
export interface ContractStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function contractDraftFrom(
  values: FormValues,
  from: ContractStart,
): ContractDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    kind: answers.choice('kind', 'supply'),
    value: answers.money('value', from.currency),
    startsAt: answers.day('startsAt'),
    endsAt: answers.day('endsAt'),
    noticeDays: answers.number('noticeDays'),
    renews: answers.isYes('renews'),
    companyId: '',
    ownerId: from.personId,
  };
}
