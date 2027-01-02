import { Effect, Layer } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Question } from '@marketplace/entities/question/model';
import type { QuestionsForMe } from '@marketplace/listing/questions/util';
import { answerOf, refusals, Does, routesOf } from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  whenSignedIn,
} from '@marketplace/server/session';

const QuestionsApi = HttpApi.make('questions').add(
  HttpApiGroup.make('questions')
    .add(
      HttpApiEndpoint.get('waiting', '/waiting', {
        params: inMarket,
        success: answerOf<QuestionsForMe>(),
        error: refusals,
      })
        .annotate(
          Does,
          'The questions about listings that wait for an answer of the shop. Answer one with `entities.change`',
        )
        .annotate(Access, whenSignedIn),
    )
    .prefix(`${areaPath('listing')}/questions`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(QuestionsApi, 'questions', (all) =>
  all.handle(
    'waiting',
    Effect.fnUntraced(function* () {
      const { data } = yield* CurrentAreaMarket;
      const { sellerId } = yield* CurrentVisitor;
      if (!sellerId) return { waiting: [] };
      const open = (yield* data.all('question', {
        filters: { status: 'open' },
      })) as unknown as readonly Question[];
      const listings = (yield* data.find('listing', [
        ...new Set(open.map(({ listingId }) => listingId)),
      ])) as unknown as readonly Listing[];
      const own = new Set(
        listings
          .filter((listing) => listing.sellerId === sellerId)
          .map(({ id }) => id),
      );
      return {
        sellerId,
        waiting: open
          .filter(({ listingId }) => own.has(listingId))
          .sort((one, other) => one.askedAt.localeCompare(other.askedAt)),
      };
    }),
  ),
);

/** What people want to know from the shop of whoever asks. */
export const questionRoutes = routesOf(QuestionsApi).pipe(
  Layer.provide(handlers),
);
