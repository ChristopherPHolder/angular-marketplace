import { Answers, FormValues } from '@marketplace/core/forms/util';
import { PriceListDraft } from '@marketplace/entities/price-list/model';

/** What the page knows without asking. */
export interface PriceListStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function priceListDraftFrom(
  values: FormValues,
  from: PriceListStart,
): PriceListDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    discount: answers.number('discount'),
    validFrom: answers.day('validFrom'),
    validUntil: answers.has('validUntil')
      ? answers.text('validUntil')
      : undefined,
    entries: [],
  };
}
