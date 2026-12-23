import { Answers, FormValues } from '@marketplace/core/forms/util';
import { BudgetDraft } from '@marketplace/entities/budget/model';

/** What the page knows without asking. */
export interface BudgetStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function budgetDraftFrom(
  values: FormValues,
  from: BudgetStart,
): BudgetDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    team: answers.has('team') ? answers.text('team') : undefined,
    period: answers.choice('period', 'month'),
    amount: answers.money('amount', from.currency),
    warnAt: answers.number('warnAt'),
    startsAt: answers.day('startsAt'),
    endsAt: answers.day('endsAt'),
    companyId: '',
    ownerId: from.personId,
  };
}
