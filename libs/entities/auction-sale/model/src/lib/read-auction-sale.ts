import type { AuctionSale } from './auction-sale';
import {
  AUCTION_SALE_KIND_OPTIONS,
  AUCTION_SALE_STATUSES,
} from './auction-sale-options';
import { moment, money, number, object, oneOf, picture, text } from './readers';

const read = object<AuctionSale>(
  {
    id: text,
    status: oneOf(AUCTION_SALE_STATUSES),
    name: text,
    about: text,
    kind: oneOf(AUCTION_SALE_KIND_OPTIONS),
    startsAt: moment,
    endsAt: moment,
    premium: number,
    lots: number,
    total: money,
  },
  {
    cover: picture,
    city: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readAuctionSale(value: unknown): AuctionSale | undefined {
  return read(value);
}
