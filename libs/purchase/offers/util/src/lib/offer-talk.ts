import {
  type Offer,
  amountOnTheTable,
  isOfferTooLate,
} from '@marketplace/entities/offer/model';
import type { Money } from '@marketplace/toolkit/money';

export interface Said {
  /** `nobody` is time that ran out. */
  readonly by: 'you' | 'seller' | 'nobody';
  /** In English for the `text` pipe, with `{amount}`. */
  readonly text: string;
  readonly amount?: Money;
  readonly message?: string;
  readonly at?: string;
}

/** What was said about a price, from the first offer to the last word. */
export function offerTalk(offer: Offer, now = new Date()): readonly Said[] {
  const { status, amount, message, madeAt, counterAmount, expiresAt } = offer;
  const last = isOfferTooLate(offer, now) ? 'expired' : status;
  const agreed = amountOnTheTable(offer);
  const talk: Said[] = [
    { by: 'you', text: 'You offered {amount}', amount, message, at: madeAt },
  ];
  if (counterAmount) {
    talk.push({
      by: 'seller',
      text: 'The seller would take {amount}',
      amount: counterAmount,
    });
  }
  // Whoever hears a price answers it.
  if (last === 'accepted' || last === 'paid') {
    talk.push(
      counterAmount
        ? { by: 'you', text: 'You took it for {amount}', amount: agreed }
        : { by: 'seller', text: 'The seller said yes' },
    );
  }
  if (last === 'paid') {
    talk.push({ by: 'you', text: 'You paid {amount}', amount: agreed });
  }
  if (last === 'declined') {
    talk.push(
      counterAmount
        ? { by: 'you', text: 'You said no' }
        : { by: 'seller', text: 'The seller said no' },
    );
  }
  if (last === 'withdrawn') {
    talk.push({ by: 'you', text: 'You took it back' });
  }
  if (last === 'expired') {
    talk.push({ by: 'nobody', text: 'Time ran out', at: expiresAt });
  }
  return talk;
}
