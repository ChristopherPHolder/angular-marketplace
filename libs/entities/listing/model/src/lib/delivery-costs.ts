import type { Money } from '@marketplace/toolkit/money';
import type { Listing } from './listing';
import {
  RegionTerms,
  freeFromIn,
  priceInRegion,
  regionOf,
  regionsIn,
} from './ships-to';

/** What somebody pays a seller who didn't say what sending costs. */
const USUAL: Readonly<Record<string, number>> = { parcel: 5.9, freight: 49 };
/** Above this, such a seller sends it for nothing. */
const USUALLY_FREE_ABOVE = 500;

/** So many of one listing, on their way from its seller. */
export interface SentLine {
  readonly listing: Pick<Listing, 'attributes' | 'location' | 'price'>;
  readonly quantity: number;
}

/** Where it goes, and how. */
export interface DeliveryWish {
  /** `parcel`, `freight`, `pickup` or `digital`. Only the first two cost something. */
  readonly mode: string;
  /** Code of a country. Without it, nobody knows more than that it is the seller's. */
  readonly country?: string;
}

export interface DeliveryCosts {
  readonly price: Money;
  /** Days until it is there, where the seller says so. */
  readonly days?: { readonly from: number; readonly to: number };
}

const isCarried = ({ mode }: DeliveryWish) => Object.hasOwn(USUAL, mode);

/** What the seller of a listing says about this country. Nothing where they don't send it. */
export function termsFor(
  { attributes, location }: SentLine['listing'],
  country = location.country,
): RegionTerms | undefined {
  const region = regionOf(location.country, country);
  return regionsIn(attributes).find((one) => one.region === region);
}

/** Whether it can get there. A seller who names no place sends everywhere. */
export const isSentTo = (
  listing: SentLine['listing'],
  wish: DeliveryWish,
): boolean =>
  !isCarried(wish) ||
  !regionsIn(listing.attributes).length ||
  Boolean(termsFor(listing, wish.country));

/** What one of it costs where it goes. Whoever picks it up pays the usual price. */
export const priceThere = (
  listing: SentLine['listing'],
  wish: DeliveryWish,
  price = listing.price,
): Money =>
  isCarried(wish)
    ? priceInRegion(termsFor(listing, wish.country), listing.price, price)
    : price;

/**
 * What it costs to send what somebody buys from one seller. It is one parcel,
 * so it costs what the dearest thing in it costs, and it takes as long as the
 * slowest. The bag, the checkout and the server all ask here, so that nobody
 * pays another sum than the one they saw.
 */
export function deliveryCosts(
  lines: readonly SentLine[],
  wish: DeliveryWish,
): DeliveryCosts | undefined {
  const [first] = lines;
  if (!first) return undefined;
  const { currency } = first.listing.price;
  if (!isCarried(wish)) return { price: { amount: 0, currency } };
  const worth = lines.reduce(
    (sum, { listing, quantity }) => sum + listing.price.amount * quantity,
    0,
  );
  const parts = lines.map(({ listing }) => {
    const terms = termsFor(listing, wish.country);
    if (!terms) {
      const amount = worth > USUALLY_FREE_ABOVE ? 0 : USUAL[wish.mode];
      return { amount };
    }
    const { shipping, fromDays, toDays } = terms;
    const freeFrom = freeFromIn(listing.attributes);
    const isFree = freeFrom !== undefined && worth >= freeFrom;
    return {
      amount: isFree ? 0 : shipping,
      days: { from: fromDays, to: toDays },
    };
  });
  const days = parts.flatMap((part) => part.days ?? []);
  return {
    price: { amount: Math.max(...parts.map((one) => one.amount)), currency },
    // The parcel waits for the last thing in it, and that one says nothing.
    ...(days.length === parts.length && {
      days: {
        from: Math.max(...days.map(({ from }) => from)),
        to: Math.max(...days.map(({ to }) => to)),
      },
    }),
  };
}
