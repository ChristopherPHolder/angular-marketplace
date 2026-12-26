import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber, numberIn } from '@marketplace/sources/made-up/stand-in';
import { Decimal, toDecimal, toMillis } from './formats';

/** What somebody would pay. */
export interface PartnerBid {
  readonly id: string;
  readonly status: string;
  readonly adId: string;
  readonly adHeadline: string;
  readonly bidderRef: string;
  readonly bidderName: string;
  readonly shopId: string;
  readonly shopName: string;
  readonly price: Decimal;
  readonly askingPrice: Decimal;
  readonly counterPrice: Decimal | null;
  readonly note: string | null;
  readonly placedAt: number;
  readonly openUntil: number;
}

/** What can be said about one. The rest is up to them. */
export type PartnerBidInput = Omit<
  PartnerBid,
  'id' | 'adHeadline' | 'bidderName' | 'shopName' | 'askingPrice' | 'placedAt'
>;

/** What is there on the first day. */
export function firstBids({
  world,
  chance,
  at,
  money,
}: Book): readonly PartnerBid[] {
  return Array.from({ length: 50 }, (_, index) => index).map((_, index) => {
    const listing = chance.pick(world.listings);
    const share = chance.between(70, 95) / 100;
    const listingId = listing.id;
    const buyerId = world.somebody(chance).id;
    const sellerId = listing.sellerId;
    return {
      id: `b${index + 1}`,
      status: chance.weighted({
        open: 4,
        counterOffer: 2,
        accepted: 2,
        turnedDown: 2,
      }),
      adId: `a${ownNumber(listingId)}`,
      adHeadline: world.nameOf('listing', listingId) ?? '',
      bidderRef: buyerId,
      bidderName: world.nameOf('user', buyerId) ?? '',
      shopId: `s${ownNumber(sellerId)}`,
      shopName: world.nameOf('seller', sellerId) ?? '',
      price: toDecimal(money(listing.price.amount * share)),
      askingPrice: toDecimal(listing.price),
      counterPrice: null,
      note: chance.happens(0.6)
        ? chance.pick([
            'I can pick it up tomorrow.',
            'Would you take a little less?',
          ])
        : null,
      placedAt: toMillis(at(-chance.mostlyLow(0, 30))),
      openUntil: toMillis(at(chance.between(1, 5))),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newPartnerBid(
  input: PartnerBidInput,
  id: string,
  { world, at, money }: Book,
): PartnerBid {
  const ad = world.listings.find(
    ({ id: one }) => one === `demo:${numberIn(input.adId)}`,
  );
  return {
    adHeadline:
      world.nameOf('listing', `demo:${numberIn(input.adId)}`) ?? input.adId,
    bidderName: world.nameOf('user', input.bidderRef) ?? input.bidderRef,
    shopName:
      world.nameOf('seller', `demo:${numberIn(input.shopId)}`) ?? input.shopId,
    askingPrice: toDecimal(ad?.price ?? money(0)),
    placedAt: toMillis(at(0)),
    ...input,
    id,
  };
}
