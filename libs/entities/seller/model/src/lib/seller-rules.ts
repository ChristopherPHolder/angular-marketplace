import type { Seller } from './seller';
import type { SellerStatus } from './seller-options';

/** What to call one, in a list or a page title. */
export function sellerTitle(seller: Seller): string {
  return seller.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<SellerStatus, readonly SellerStatus[]>> = {
  pending: ['active', 'blocked'],
  active: ['away', 'blocked', 'closed'],
  away: ['active', 'closed'],
  blocked: ['active', 'closed'],
  closed: [],
};

const OPEN: readonly SellerStatus[] = ['pending', 'active', 'away', 'blocked'];

export function nextSellerStatuses({
  status,
}: Pick<Seller, 'status'>): readonly SellerStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canSellerBecome(
  { status }: Pick<Seller, 'status'>,
  next: SellerStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isSellerOpen({ status }: Pick<Seller, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Good for a long time, with enough people who say so. */
export function isTopSeller({
  rating,
  reviews,
  answersWithin,
}: Seller): boolean {
  return rating >= 4.7 && reviews >= 50 && answersWithin <= 24;
}

/** A single bad review says little, so nobody is judged by it yet. */
export function isSellerNew({ reviews, sales }: Seller): boolean {
  return reviews < 5 && sales < 10;
}
