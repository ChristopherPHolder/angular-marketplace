import type { Book } from '@marketplace/sources/made-up/stand-in';

import { toTen, toAddress } from './formats';

/** What a buyer thought of it. */
export interface ProviderReview {
  readonly id: string;
  readonly status: string;
  readonly score: number;
  readonly headline: string;
  readonly body: string;
  readonly reviewer_ref: string;
  readonly reviewer_name: string;
  readonly product_ref: string;
  readonly product_name: string;
  readonly merchant_ref: string;
  readonly merchant_name: string;
  readonly photos: readonly string[];
  readonly verified_purchase: boolean;
  readonly helpful_votes: number;
  readonly merchant_reply: string | null;
  readonly submitted_at: string;
}

/** What can be said about one. The rest is up to them. */
export type ProviderReviewInput = Omit<
  ProviderReview,
  | 'id'
  | 'reviewer_name'
  | 'product_name'
  | 'merchant_name'
  | 'verified_purchase'
  | 'helpful_votes'
  | 'submitted_at'
> &
  Partial<Pick<ProviderReview, 'verified_purchase' | 'helpful_votes'>>;

/** What they call the status of ours. */
export const REVIEW_STATUS_WORDS = {
  pending: 'in_moderation',
  published: 'public',
  hidden: 'unlisted',
  rejected: 'refused',
} as const;

/** What is there on the first day. */
export const firstReviews = ({ world }: Book): readonly ProviderReview[] =>
  world.reviews.map((review, index) => {
    const { listing, authorId } = review;
    return {
      id: `rev${index + 1}`,
      status: REVIEW_STATUS_WORDS[review.status],
      score: toTen(review.stars),
      headline: review.title,
      body: review.text,
      reviewer_ref: authorId,
      reviewer_name: world.nameOf('user', authorId) ?? '',
      product_ref: listing.id,
      product_name: listing.title,
      merchant_ref: listing.sellerId,
      merchant_name: listing.sellerName,
      photos: review.pictures.map(toAddress),
      verified_purchase: review.verified,
      helpful_votes: review.helpful,
      merchant_reply: review.answer ?? null,
      submitted_at: review.writtenAt,
    };
  });

/** Fills in what they add themselves when somebody makes one. */
export function newProviderReview(
  input: ProviderReviewInput,
  id: string,
  { world, at }: Book,
): ProviderReview {
  return {
    reviewer_name:
      world.nameOf('user', input.reviewer_ref) ?? input.reviewer_ref,
    product_name:
      world.nameOf('listing', input.product_ref) ?? input.product_ref,
    merchant_name:
      world.nameOf('seller', input.merchant_ref) ?? input.merchant_ref,
    verified_purchase: false,
    helpful_votes: 0,
    submitted_at: at(0),
    ...input,
    id,
  };
}
