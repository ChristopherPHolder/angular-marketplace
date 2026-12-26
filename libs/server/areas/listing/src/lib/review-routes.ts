import { Effect, Layer, Schema, Semaphore } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import type { Review } from '@marketplace/entities/review/model';
import {
  HelpedAnswer,
  HelpedCount,
  ReviewSummary,
  summaryOf,
} from '@marketplace/listing/reviews/util';
import {
  Forbidden,
  NotFound,
  answerOf,
  refusals,
  sourceId,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  forEachMarket,
  inMarket,
  keptForEachMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { publishedReviews } from './follow-ratings';

const ReviewsApi = HttpApi.make('reviews').add(
  HttpApiGroup.make('reviews')
    .add(
      HttpApiEndpoint.get('summary', '/summary', {
        params: inMarket,
        query: { listingId: Schema.optionalKey(sourceId) },
        success: answerOf<ReviewSummary>(),
        error: refusals,
      }),
      HttpApiEndpoint.get('helped', '/helped', {
        params: inMarket,
        success: answerOf<HelpedAnswer>(),
        error: refusals,
      }).annotate(Access, whenSignedIn),
      HttpApiEndpoint.put('sayHelped', '/helped/:id', {
        params: { ...inMarket, id: sourceId },
        payload: Schema.Struct({ helped: Schema.Boolean }),
        success: answerOf<HelpedCount>(),
        error: refusals,
      }).annotate(Access, whenSignedIn),
    )
    .prefix(`${areaPath('listing')}/reviews`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  ReviewsApi,
  'reviews',
  Effect.fnUntraced(function* (all) {
    /** By person, so that everybody counts once. */
    const helpedIn = yield* keptForEachMarket<readonly string[]>(
      'listing/helpful-reviews',
    );
    // Two people at once must not count from the same number.
    const turnIn = yield* forEachMarket(() => Semaphore.make(1));

    return all
      .handle(
        'summary',
        Effect.fnUntraced(function* ({ query }) {
          const { data } = yield* CurrentAreaMarket;
          return summaryOf(yield* publishedReviews(data, query.listingId));
        }),
      )
      .handle(
        'helped',
        Effect.fnUntraced(function* () {
          const { user } = yield* signedIn;
          const kept = yield* helpedIn(yield* CurrentAreaMarket);
          return { ids: kept.get(user.id) ?? [] };
        }),
      )
      .handle(
        'sayHelped',
        Effect.fnUntraced(function* ({ params: { id }, payload: { helped } }) {
          const { user } = yield* signedIn;
          const market = yield* CurrentAreaMarket;
          const kept = yield* helpedIn(market);
          const turn = yield* turnIn(market);
          const count = Effect.gen(function* () {
            const ids = kept.get(user.id) ?? [];
            const found = yield* market.data.findOne('review', id);
            const review = found as unknown as Review;
            if (ids.includes(id) === helped) {
              return { ids, helpful: review.helpful };
            }
            if (review.status !== 'published') return yield* new NotFound();
            if (review.authorId === user.id) {
              return yield* new Forbidden({ message: 'You wrote this one' });
            }
            const helpful = Math.max(0, review.helpful + (helped ? 1 : -1));
            yield* market.data
              .change('review', id, { helpful }, {})
              .pipe(Effect.orDie);
            const next = helped
              ? [...ids, id]
              : ids.filter((one) => one !== id);
            kept.set(user.id, next);
            return { ids: next, helpful };
          });
          return yield* turn.withPermit(Effect.uninterruptible(count));
        }),
      );
  }),
);

/** What all reviews add up to, and which ones helped somebody. */
export const reviewRoutes = HttpApiBuilder.layer(ReviewsApi).pipe(
  Layer.provide(handlers),
);
