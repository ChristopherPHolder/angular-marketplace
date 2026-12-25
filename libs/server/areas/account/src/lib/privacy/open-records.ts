import { Bid, BID_KIND } from '@marketplace/entities/bid/model';
import { Booking, BOOKING_KIND } from '@marketplace/entities/booking/model';
import { Claim, CLAIM_KIND } from '@marketplace/entities/claim/model';
import { Order, ORDER_KIND } from '@marketplace/entities/order/model';
import { MarketItem } from '@marketplace/server/plugins';

/** What somebody still owes others, or others owe them. */
const IS_OPEN: Readonly<Record<string, (item: MarketItem) => boolean>> = {
  order: (item) => ORDER_KIND.isOpen(item as unknown as Order),
  booking: (item) => BOOKING_KIND.isOpen(item as unknown as Booking),
  bid: (item) => BID_KIND.isOpen(item as unknown as Bid),
  claim: (item) => CLAIM_KIND.isOpen(item as unknown as Claim),
};

export const KINDS_TO_FINISH = Object.keys(IS_OPEN);

export const isUnfinished = (kind: string, item: MarketItem): boolean =>
  IS_OPEN[kind]?.(item) ?? false;
