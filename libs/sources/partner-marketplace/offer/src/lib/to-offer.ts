import { ourWord } from '@marketplace/core/sources/util';
import {
  PartnerBid,
  PartnerBidInput,
  fromOwnId,
  toOwnId,
  fromDecimal,
  toDecimal,
  fromMillis,
  toMillis,
} from '@marketplace/sources/partner-marketplace/connection';
import type { Offer, OfferDraft } from '@marketplace/entities/offer/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Offer['status'], string>> = {
  open: 'open',
  countered: 'counterOffer',
  accepted: 'accepted',
  paid: 'paid',
  declined: 'turnedDown',
  withdrawn: 'takenBack',
  expired: 'expired',
};

/** What somebody would pay. As an offer of ours. */
export function toOffer(partnerBid: PartnerBid): Offer {
  return {
    id: fromOwnId(partnerBid.id),
    status: ourWord(STATUS_WORDS, partnerBid.status, 'open'),
    listingId: fromOwnId(partnerBid.adId),
    listingName: partnerBid.adHeadline,
    buyerId: partnerBid.bidderRef,
    buyerName: partnerBid.bidderName,
    sellerId: fromOwnId(partnerBid.shopId),
    sellerName: partnerBid.shopName,
    amount: fromDecimal(partnerBid.price),
    askingPrice: fromDecimal(partnerBid.askingPrice),
    counterAmount:
      partnerBid.counterPrice === null
        ? undefined
        : fromDecimal(partnerBid.counterPrice),
    message: partnerBid.note ?? undefined,
    madeAt: fromMillis(partnerBid.placedAt),
    expiresAt: fromMillis(partnerBid.openUntil),
  };
}

export function fromOffer(offer: OfferDraft): PartnerBidInput {
  return {
    status: STATUS_WORDS[offer.status ?? 'open'],
    adId: toOwnId(offer.listingId),
    bidderRef: offer.buyerId,
    shopId: toOwnId(offer.sellerId),
    price: toDecimal(offer.amount),
    counterPrice:
      offer.counterAmount === undefined ? null : toDecimal(offer.counterAmount),
    note: offer.message ?? null,
    openUntil: toMillis(offer.expiresAt),
  };
}
