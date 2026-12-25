import type { AuctionSale } from './auction-sale';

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
