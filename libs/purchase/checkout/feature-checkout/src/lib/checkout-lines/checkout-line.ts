import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { Bid } from '@marketplace/entities/bid/model';
import type { Listing } from '@marketplace/entities/listing/model';
import { Offer, amountOnTheTable } from '@marketplace/entities/offer/model';
import {
  BagItem,
  ItemProblem,
  itemProblem,
} from '@marketplace/purchase/bag/util';
import type { Money } from '@marketplace/toolkit/money';

/** One thing somebody is about to pay for. */
export interface CheckoutLine {
  readonly id: string;
  readonly name: string;
  readonly version?: string;
  readonly picture?: string;
  readonly quantity: number;
  readonly price: Money;
  readonly sum: Money;
  /** Once it is here. It says where it is sent. */
  readonly listing?: Listing;
  /** What the seller asked for first. */
  readonly before?: Money;
  /** The seller asks for another price in the country it goes to. */
  readonly isPricedThere?: boolean;
  /** Why it can’t be bought like this any more. */
  readonly problem?: ItemProblem;
}

export const lineOfItem = (
  item: BagItem,
  configuration: MarketConfiguration,
): CheckoutLine => {
  const { id, version, quantity, listing, isPricedThere } = item;
  const { title: name, price, pictures } = listing;
  const sum = { ...price, amount: price.amount * quantity };
  const problem = itemProblem(item, configuration);
  const picture = pictures[0]?.src;
  return {
    id,
    name,
    version,
    picture,
    quantity,
    price,
    sum,
    listing,
    isPricedThere,
    problem,
  };
};

export const lineOfBid = (bid: Bid, listing?: Listing): CheckoutLine => ({
  id: bid.id,
  name: bid.listingName,
  picture: listing?.pictures[0]?.src,
  quantity: 1,
  price: bid.amount,
  listing,
  sum: bid.amount,
});

export const lineOfOffer = (offer: Offer, listing?: Listing): CheckoutLine => {
  const { id, listingName: name, askingPrice } = offer;
  const price = amountOnTheTable(offer);
  return {
    id,
    name,
    picture: listing?.pictures[0]?.src,
    quantity: 1,
    price,
    listing,
    sum: price,
    ...(price.amount < askingPrice.amount && { before: askingPrice }),
  };
};
