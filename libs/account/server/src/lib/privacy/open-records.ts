import { Bid, isBidOpen } from '@marketplace/entities/bid/model';
import { Booking, isBookingOpen } from '@marketplace/entities/booking/model';
import { Claim, isClaimOpen } from '@marketplace/entities/claim/model';
import { Order, isOrderOpen } from '@marketplace/entities/order/model';
import { MarketItem } from '@marketplace/server/plugins';

/** What somebody still owes others, or others owe them. */
const IS_OPEN: Readonly<Record<string, (item: MarketItem) => boolean>> = {
  order: (item) => isOrderOpen(item as unknown as Order),
  booking: (item) => isBookingOpen(item as unknown as Booking),
  bid: (item) => isBidOpen(item as unknown as Bid),
  claim: (item) => isClaimOpen(item as unknown as Claim),
};

export const KINDS_TO_FINISH = Object.keys(IS_OPEN);

export const isUnfinished = (kind: string, item: MarketItem): boolean =>
  IS_OPEN[kind]?.(item) ?? false;
