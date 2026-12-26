import type { DemoStart } from '@marketplace/sources/demo/connection';
import type { Chance } from '@marketplace/sources/made-up/world';

export type Known = Readonly<Record<string, string | number | boolean>>;

/** Something that made a workflow start. */
export interface Happened {
  readonly aboutKind?: string;
  readonly aboutId?: string;
  readonly aboutName?: string;
  readonly values: Known;
  /** How many days ago, when the thing itself says so. */
  readonly daysAgo?: number;
}

const DAY = 86_400_000;

/** Something that fits the topic, taken from what exists on the first day. */
export function whatHappened(
  topic: string,
  index: number,
  demo: DemoStart,
  chance: Chance,
): Happened {
  const { world } = demo;
  const order = world.orders[(index * 7) % world.orders.length];
  const listing = world.listings[(index * 11) % world.listings.length];
  const buyerName = demo.nameOf('user', order.buyerId);
  const daysAgo = (day: string) =>
    (demo.firstDay.getTime() - Date.parse(day)) / DAY;
  switch (topic) {
    case 'order.placed':
    case 'order.shipped': {
      const { id, number, total, lines, placedAt, sellerId, subtotal } = order;
      return {
        aboutKind: 'order',
        aboutId: id,
        aboutName: number,
        daysAgo: daysAgo(placedAt),
        values: {
          number,
          total: total.amount,
          lines: lines.length,
          buyerName,
          sellerName: demo.nameOf('seller', sellerId),
          deliveryMode: subtotal.amount > 2_000 ? 'freight' : 'parcel',
          placedAt,
        },
      };
    }
    case 'claim.opened':
    case 'return.requested': {
      const [reason, subject] = chance.pick(PROBLEMS);
      return {
        aboutKind: 'order',
        aboutId: order.id,
        aboutName: order.number,
        values: {
          subject,
          reason,
          amount: order.total.amount,
          wish: 'refund',
          openedByName: buyerName,
          orderName: order.number,
        },
      };
    }
    case 'offer.received': {
      const askingPrice = listing.price.amount;
      return {
        ...aboutListing(listing),
        values: {
          listingName: listing.title,
          askingPrice,
          amount: Math.round(askingPrice * chance.between(70, 95)) / 100,
          buyerName,
          message: 'Would you take less?',
        },
      };
    }
    case 'review.posted': {
      const rating = chance.pick([1, 2, 4, 4, 5, 5, 5]);
      return {
        ...aboutListing(listing),
        values: {
          rating,
          text: rating < 3 ? 'It came late.' : 'Just as described.',
          authorName: buyerName,
          listingName: listing.title,
          verified: chance.happens(0.8),
        },
      };
    }
    case 'listing.published':
      return {
        ...aboutListing(listing),
        daysAgo: daysAgo(listing.publishedAt),
        values: {
          title: listing.title,
          price: listing.price.amount,
          categoryName: listing.categoryName,
          sellerName: listing.sellerName,
          pictures: listing.pictures.length,
          sponsored: false,
        },
      };
    case 'case.opened':
      return {
        values: {
          subject: 'Where is my parcel?',
          topic: 'order',
          priority: chance.pick(['low', 'normal', 'normal', 'urgent']),
          openedByName: buyerName,
        },
      };
    case 'stock.low':
      return {
        ...aboutListing(listing),
        values: {
          itemName: listing.title,
          placeName: `A-0${chance.between(1, 9)}-${chance.between(1, 4)}`,
          quantity: chance.between(0, 4),
          reorderAt: 5,
          reorderTo: 40,
        },
      };
    default:
      return { values: {} };
  }
}

const PROBLEMS = [
  ['not-arrived', 'It never arrived'],
  ['damaged', 'The corner is broken'],
  ['not-as-described', 'The color is different'],
  ['changed-mind', 'I ordered too much'],
] as const;

const aboutListing = ({
  id,
  title,
}: {
  readonly id: string;
  readonly title: string;
}) => ({
  aboutKind: 'listing',
  aboutId: id,
  aboutName: title,
});
