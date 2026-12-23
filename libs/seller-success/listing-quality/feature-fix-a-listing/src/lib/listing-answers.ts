import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';

/** What a form about listing starts with. */
export function listingAnswers(listing: Listing): FormValues {
  return {
    title: listing.title,
    description: listing.description,
    price: listing.price.amount,
    per: listing.per,
    saleMode: listing.saleMode,
    quantity: listing.quantity,
    endsAt: listing.endsAt?.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function listingChangesFrom(
  values: FormValues,
  currency: string,
): Partial<ListingDraft> {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    description: answers.has('description')
      ? answers.text('description')
      : undefined,
    price: answers.money('price', currency),
    per: answers.choice('per', 'once'),
    saleMode: answers.choice('saleMode', 'fixed-price'),
    quantity: answers.number('quantity'),
    endsAt: answers.has('endsAt') ? answers.text('endsAt') : undefined,
  };
}
