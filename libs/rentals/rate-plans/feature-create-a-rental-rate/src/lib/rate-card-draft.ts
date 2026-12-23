import { Answers, FormValues } from '@marketplace/core/forms/util';
import { RateCardDraft } from '@marketplace/entities/rate-card/model';

/** What the page knows without asking. */
export interface RateCardStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function rateCardDraftFrom(
  values: FormValues,
  from: RateCardStart,
): RateCardDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    service: answers.text('service'),
    zone: answers.choice('zone', 'local'),
    base: answers.money('base', from.currency),
    perKilo: answers.money('perKilo', from.currency),
    leadDays: answers.number('leadDays'),
    validFrom: answers.day('validFrom'),
    carrierId: '',
  };
}
