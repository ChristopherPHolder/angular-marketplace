import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Offer } from '@marketplace/entities/offer/model';

/** Without what is worked out each time: names that follow from the rest. */
export type OfferRecord = Omit<
  Offer,
  'listingName' | 'buyerName' | 'sellerName'
>;

/** Offers on the first day, the same ones every time the server starts. */
export function makeOffers(
  demo: DemoMarket,
  chance: Chance,
): readonly OfferRecord[] {
  const listings = demo.world.listings.filter(
    ({ saleMode }) => saleMode === 'offers',
  );
  return count(90, (number) => {
    const {
      id: listingId,
      sellerId,
      price: askingPrice,
    } = chance.pick(listings.length ? listings : demo.world.listings);
    const status = chance.weighted({
      open: 5,
      countered: 2,
      accepted: 2,
      paid: 3,
      declined: 2,
      withdrawn: 1,
      expired: 2,
    });
    const share = 0.7 + chance.next() * 0.28;
    const isOpen =
      status === 'open' || status === 'countered' || status === 'accepted';
    const days = isOpen ? chance.next() * 2 : chance.mostlyLow(3, 30);
    return {
      id: `demo:${number}`,
      status,
      listingId,
      sellerId,
      askingPrice,
      buyerId: demo.world.somebody(chance).id,
      amount: demo.money(Math.max(1, Math.round(askingPrice.amount * share))),
      counterAmount:
        status === 'countered'
          ? demo.money(
              Math.max(1, Math.round((askingPrice.amount * (share + 1)) / 2)),
            )
          : undefined,
      message: chance.happens(0.6)
        ? chance.pick([
            'I can pick it up tomorrow.',
            'Would that work for you?',
            'Cash, this week.',
          ])
        : undefined,
      madeAt: demo.at(-days),
      expiresAt: demo.at(2 - days),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
