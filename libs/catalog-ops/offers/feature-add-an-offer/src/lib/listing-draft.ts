import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ListingDraft } from '@marketplace/entities/listing/model';

/** What the page knows without asking. */
export interface ListingStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function listingDraftFrom(
  values: FormValues,
  from: ListingStart,
): ListingDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    description: answers.has('description')
      ? answers.text('description')
      : undefined,
    price: answers.money('price', from.currency),
    per: answers.choice('per', 'once'),
    saleMode: answers.choice('saleMode', 'fixed-price'),
    quantity: answers.number('quantity'),
    endsAt: answers.has('endsAt') ? answers.text('endsAt') : undefined,
    type: 'other',
    sellerId: from.personId,
    categoryId: '',
    attributes: {},
    pictures: [],
    location: {
      city: '',
      country: '',
      coordinates: { latitude: 0, longitude: 0 },
    },
  };
}
