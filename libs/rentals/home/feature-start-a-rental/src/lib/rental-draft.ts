import { Answers, FormValues } from '@marketplace/core/forms/util';
import { RentalDraft } from '@marketplace/entities/rental/model';

/** What the page knows without asking. */
export interface RentalStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function rentalDraftFrom(
  values: FormValues,
  from: RentalStart,
): RentalDraft {
  const answers = new Answers(values);
  return {
    from: answers.day('from'),
    until: answers.day('until'),
    price: answers.money('price', from.currency),
    deposit: answers.money('deposit', from.currency),
    returnedAt: answers.has('returnedAt')
      ? answers.text('returnedAt')
      : undefined,
    damage: answers.has('damage') ? answers.text('damage') : undefined,
    assetId: '',
    userId: from.personId,
  };
}
