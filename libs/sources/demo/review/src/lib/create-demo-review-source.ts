import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Review,
  REVIEW_KIND,
  ReviewDraft,
} from '@marketplace/entities/review/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ReviewRecord, makeReviews } from './make-reviews';

/** Reviews that live in memory. What people change stays until the server stops. */
export function createDemoReviewSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Review, ReviewDraft> {
  const demo = connection.market(market);

  const settle = (item: ReviewRecord): Review => ({
    ...item,
    authorName: demo.nameOf('user', item.authorId),
    listingName: demo.nameOf('listing', item.listingId),
    sellerName: demo.nameOf('seller', item.sellerId),
  });
  const table = demo.tableOf(REVIEW_KIND, makeReviews, settle);

  return demoSource<Review, ReviewDraft, ReviewRecord>({
    kind: REVIEW_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'pending',
      verified: false,
      helpful: 0,
      writtenAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
