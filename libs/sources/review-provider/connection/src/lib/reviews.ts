import type { Book } from '@marketplace/sources/made-up/stand-in';
import { reviewAbout } from '@marketplace/sources/made-up/world';

import { optional } from '@marketplace/sources/made-up/stand-in';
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
>;

/** What is there on the first day. */
export function firstReviews({
  world,
  chance,
  at,
}: Book): readonly ProviderReview[] {
  return Array.from({ length: 140 }, (_, index) => index).map((_, index) => {
    const listing = chance.pick(world.listings);
    const said = reviewAbout(listing, world.language, chance);
    const authorId = world.somebody(chance).id;
    const listingId = listing.id;
    const sellerId = listing.sellerId;
    return {
      id: `rev${index + 1}`,
      status: chance.weighted({
        public: 12,
        in_moderation: 2,
        unlisted: 1,
        refused: 1,
      }),
      score: toTen(said.stars),
      headline: said.title,
      body: said.text,
      reviewer_ref: authorId,
      reviewer_name: world.nameOf('user', authorId) ?? '',
      product_ref: listingId,
      product_name: world.nameOf('listing', listingId) ?? '',
      merchant_ref: sellerId,
      merchant_name: world.nameOf('seller', sellerId) ?? '',
      photos: [].map(toAddress),
      verified_purchase: chance.happens(0.6),
      helpful_votes: chance.between(0, 60),
      merchant_reply: optional(
        chance.happens(0.3) ? said.answer : undefined,
        (it) => it,
      ),
      submitted_at: at(-chance.mostlyLow(0, 500)),
    };
  });
}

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
