import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ReviewSource } from '@marketplace/entities/review/contract';
import {
  Review,
  ReviewDraft,
  canReviewBecome,
  reviewTitle,
  selectReviews,
} from '@marketplace/entities/review/model';

import { ReviewRecord, makeReviews } from './make-reviews';

/** Reviews that live in memory. What people change stays until the server stops. */
export function createDemoReviewSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ReviewSource {
  const demo = connection.market(market);

  const settle = (item: ReviewRecord): Review => ({
    ...item,
    authorName: demo.nameOf('user', item.authorId),
    listingName: demo.nameOf('listing', item.listingId),
    sellerName: demo.nameOf('seller', item.sellerId),
  });
  const table = demo.table<Review>('review', reviewTitle, (start, chance) =>
    makeReviews(start, chance).map(settle),
  );

  return demoSource<Review, ReviewDraft, ReviewRecord>({
    label: 'review',
    table,
    select: selectReviews,
    begin: (draft, id) => ({
      status: 'pending',
      verified: false,
      helpful: 0,
      writtenAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canReviewBecome,
  });
}
