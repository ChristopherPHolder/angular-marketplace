import { Answers, FormValues } from '@marketplace/core/forms/util';
import { QuoteDraft } from '@marketplace/entities/quote/model';

/** What the page knows without asking. */
export interface QuoteStart {
  readonly listingId: string;
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function quoteDraftFrom(
  values: FormValues,
  from: QuoteStart,
): QuoteDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    provider: answers.text('provider'),
    kind: answers.choice('kind', 'loan'),
    total: answers.money('total', from.currency),
    monthly: answers.has('monthly')
      ? answers.money('monthly', from.currency)
      : undefined,
    interest: answers.has('interest') ? answers.number('interest') : undefined,
    months: answers.has('months') ? answers.number('months') : undefined,
    includes: answers.list('includes'),
    conditions: answers.has('conditions')
      ? answers.text('conditions')
      : undefined,
    validUntil: answers.day('validUntil'),
    customerId: from.personId,
  };
}
