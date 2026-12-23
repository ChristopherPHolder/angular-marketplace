import { Answers, FormValues } from '@marketplace/core/forms/util';
import { SubscriptionDraft } from '@marketplace/entities/subscription/model';

/** What the page knows without asking. */
export interface SubscriptionStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function subscriptionDraftFrom(
  values: FormValues,
  from: SubscriptionStart,
): SubscriptionDraft {
  const answers = new Answers(values);
  return {
    price: answers.money('price', from.currency),
    period: answers.choice('period', 'month'),
    quantity: answers.number('quantity'),
    nextAt: answers.day('nextAt'),
    planId: '',
    userId: from.personId,
  };
}
