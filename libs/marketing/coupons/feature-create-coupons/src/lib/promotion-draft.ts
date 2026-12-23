import { Answers, FormValues } from '@marketplace/core/forms/util';
import { PromotionDraft } from '@marketplace/entities/promotion/model';

/** What the page knows without asking. */
export interface PromotionStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function promotionDraftFrom(
  values: FormValues,
  from: PromotionStart,
): PromotionDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    code: answers.has('code') ? answers.text('code') : undefined,
    kind: answers.choice('kind', 'percentage'),
    percentage: answers.has('percentage')
      ? answers.number('percentage')
      : undefined,
    amount: answers.has('amount')
      ? answers.money('amount', from.currency)
      : undefined,
    minimum: answers.has('minimum')
      ? answers.money('minimum', from.currency)
      : undefined,
    terms: answers.has('terms') ? answers.text('terms') : undefined,
    limit: answers.has('limit') ? answers.number('limit') : undefined,
    startsAt: answers.day('startsAt'),
    endsAt: answers.day('endsAt'),
  };
}
