import type { Book } from '@marketplace/sources/made-up/stand-in';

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

/** Few stars and kind words would look made up. */
const SAID: readonly (readonly (readonly [title: string, text: string])[])[] = [
  [
    ['Not what I expected', 'The pictures were nicer than the real thing.'],
    ['Took too long', 'Three weeks, and nobody answered.'],
  ],
  [
    [
      'Good, with one catch',
      'A small scratch nobody mentioned, but we found a fair solution.',
    ],
    ['Does what it should', 'Nothing special, and nothing wrong with it.'],
  ],
  [
    [
      'Exactly as described',
      'Quick answers, careful packing and no surprises.',
    ],
    ['Better than expected', 'I would buy here again without thinking twice.'],
  ],
];
/** What is there on the first day. */
export function firstReviews({
  world,
  chance,
  at,
}: Book): readonly ProviderReview[] {
  return Array.from({ length: 140 }, (_, index) => index).map((_, index) => {
    const { listing, stars } = {
      listing: chance.pick(world.listings),
      stars: 5 - Math.floor(chance.mostlyLow(0, 5)),
    };
    const [title, text] = chance.pick(SAID[stars < 3 ? 0 : stars < 5 ? 1 : 2]);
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
      score: toTen(stars),
      headline: title,
      body: text,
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
        chance.happens(0.3) ? 'Thank you for telling us.' : undefined,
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
