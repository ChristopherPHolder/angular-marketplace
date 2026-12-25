import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Review,
  REVIEW_KIND,
  ReviewDraft,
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
): DataSource<Review, ReviewDraft> {
  return providerSource({
    kind: REVIEW_KIND,
    account: connection.account(market),
    resource: 'reviews',
    toOwnId,
    toOurs: toReview,
    toTheirs: fromReview,
    cannot: ['remove'],
  });
}
