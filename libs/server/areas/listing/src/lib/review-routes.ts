import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import { ReviewSummary, summaryOf } from '@marketplace/listing/reviews/util';
import {
  answerOf,
  refusals,
  sourceId,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  inMarket,
} from '@marketplace/server/plugins';
import { FromVisitor } from '@marketplace/server/session';
import { publishedReviews } from './follow-ratings';

const ReviewsApi = HttpApi.make('reviews').add(
  HttpApiGroup.make('reviews')
    .add(
      HttpApiEndpoint.get('summary', '/summary', {
        params: inMarket,
        query: { listingId: Schema.optionalKey(sourceId) },
        success: answerOf<ReviewSummary>(),
        error: refusals,
      }).annotate(
        Does,
        'How many stars there are and how many of each, for one listing or the whole market',
      ),
    )
    .prefix(`${areaPath('listing')}/reviews`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(ReviewsApi, 'reviews', (all) =>
  all.handle(
    'summary',
    Effect.fnUntraced(function* ({ query }) {
      const { data } = yield* CurrentAreaMarket;
      return summaryOf(yield* publishedReviews(data, query.listingId));
    }),
  ),
);

/** What all reviews add up to. */
export const reviewRoutes = routesOf(ReviewsApi).pipe(Layer.provide(handlers));
