import type { AuctionSale } from './auction-sale';
import type { AuctionSaleStatus } from './auction-sale-options';

/** What to call one, in a list or a page title. */
export function auctionSaleTitle(auctionSale: AuctionSale): string {
  return auctionSale.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<AuctionSaleStatus, readonly AuctionSaleStatus[]>> =
  {
    planned: ['open', 'cancelled'],
    open: ['closed', 'cancelled'],
    closed: ['settled'],
    settled: [],
    cancelled: [],
  };

const OPEN: readonly AuctionSaleStatus[] = ['planned', 'open', 'closed'];

export function nextAuctionSaleStatuses({
  status,
}: Pick<AuctionSale, 'status'>): readonly AuctionSaleStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canAuctionSaleBecome(
  { status }: Pick<AuctionSale, 'status'>,
  next: AuctionSaleStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isAuctionSaleOpen({
  status,
}: Pick<AuctionSale, 'status'>): boolean {
  return OPEN.includes(status);
}

export function isBiddingTime(
  { status, startsAt, endsAt }: AuctionSale,
  now = new Date(),
): boolean {
  return (
    status === 'open' &&
    Date.parse(startsAt) <= now.getTime() &&
    now.getTime() < Date.parse(endsAt)
  );
}

export function auctionSaleProblem({
  startsAt,
  endsAt,
  premium,
}: AuctionSale): string | undefined {
  if (Date.parse(endsAt) <= Date.parse(startsAt))
    return 'It has to end after it starts';
  if (premium < 0 || premium > 40)
    return 'A premium is between 0 and 40 percent';
  return undefined;
}
