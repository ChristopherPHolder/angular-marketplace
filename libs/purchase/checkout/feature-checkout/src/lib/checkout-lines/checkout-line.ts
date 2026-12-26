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
  /** What the seller asked for first. */
  readonly before?: Money;
  /** Why it can’t be bought like this any more. */
  readonly problem?: ItemProblem;
}

export const lineOfItem = (
  item: BagItem,
  configuration: MarketConfiguration,
): CheckoutLine => {
  const { id, version, quantity, listing } = item;
  const { title: name, price, pictures } = listing;
  const sum = { ...price, amount: price.amount * quantity };
  const problem = itemProblem(item, configuration);
  const picture = pictures[0]?.src;
  return { id, name, version, picture, quantity, price, sum, problem };
};

export const lineOfBid = (bid: Bid, listing?: Listing): CheckoutLine => ({
  id: bid.id,
  name: bid.listingName,
  picture: listing?.pictures[0]?.src,
  quantity: 1,
  price: bid.amount,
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
    sum: price,
    ...(price.amount < askingPrice.amount && { before: askingPrice }),
  };
};
