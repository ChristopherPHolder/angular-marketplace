import { Answers, FormValues } from '@marketplace/core/forms/util';
import { OfferDraft } from '@marketplace/entities/offer/model';

/** What the page knows without asking. */
export interface OfferStart {
  readonly listingId: string;
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function offerDraftFrom(
  values: FormValues,
  from: OfferStart,
): OfferDraft {
  const answers = new Answers(values);
  return {
    amount: answers.money('amount', from.currency),
    message: answers.has('message') ? answers.text('message') : undefined,
    listingId: from.listingId,
    buyerId: from.personId,
    sellerId: from.personId,
    expiresAt: inDays(7),
  };
}

const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString();
