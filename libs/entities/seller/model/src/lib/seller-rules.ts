import type { Seller } from './seller';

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
