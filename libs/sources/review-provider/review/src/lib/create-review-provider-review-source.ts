import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ReviewSource } from '@marketplace/entities/review/contract';
import {
  canReviewBecome,
  selectReviews,
} from '@marketplace/entities/review/model';
import {
  ReviewProviderConnection,
  toOwnId,
} from '@marketplace/sources/review-provider/connection';
import { fromReview, toReview } from './to-review';

/** Reviews from the review provider. What was said can be hidden, but not taken back. */
export function createReviewProviderReviewSource(
  market: MarketConfiguration,
  connection: ReviewProviderConnection,
): ReviewSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectReviews((await account.all('reviews')).map(toReview), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('reviews', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toReview);
    },
    create: async (draft) =>
      toReview(await account.create('reviews', fromReview(draft))),
    async change(id, changes) {
      const theirs = await account.one('reviews', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no review ${id}`);
      const before = toReview(theirs);
      if (changes.status && !canReviewBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This review is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toReview(
        await account.change(
          'reviews',
          theirs.id,
          fromReview({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} reviews in the review provider from here`,
  );
}
