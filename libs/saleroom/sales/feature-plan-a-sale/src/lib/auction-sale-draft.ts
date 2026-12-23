import { Answers, FormValues } from '@marketplace/core/forms/util';
import { AuctionSaleDraft } from '@marketplace/entities/auction-sale/model';

/** What the page knows without asking. */
export interface AuctionSaleStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function auctionSaleDraftFrom(
  values: FormValues,
  from: AuctionSaleStart,
): AuctionSaleDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    about: answers.text('about'),
    kind: answers.choice('kind', 'online'),
    city: answers.has('city') ? answers.text('city') : undefined,
    startsAt: answers.day('startsAt'),
    endsAt: answers.day('endsAt'),
    premium: answers.number('premium'),
  };
}
