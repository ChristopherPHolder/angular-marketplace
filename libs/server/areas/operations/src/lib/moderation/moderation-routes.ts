import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { Desk } from '@marketplace/operations/moderation/util';
import {
  Conflict,
  Forbidden,
  answerOf,
  refusals,
  sourceId,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  forEachMarket,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  onlyWith,
  signedIn,
} from '@marketplace/server/session';
import { makeModerationDesk } from './moderation-desk';

const DECIDE = 'operations.moderation.manage';
const mayLook = onlyWith(DECIDE, 'operations.moderation.view');
const mayDecide = onlyWith(DECIDE);

const aboutListing = { ...inMarket, listingId: sourceId };
const answers = { success: answerOf<Desk>(), error: refusals };

const ModerationApi = HttpApi.make('moderation').add(
  HttpApiGroup.make('moderation')
    .add(
      HttpApiEndpoint.get('desk', '/desk', {
        params: inMarket,
        ...answers,
      })
        .annotate(
          Does,
          'The listings that wait for a check, who looks at which, and who was asked for a second look. Approve or reject one with `entities.change` and its `status`',
        )
        .annotate(Access, mayLook),
      HttpApiEndpoint.put('look', '/looks/:listingId', {
        params: aboutListing,
        ...answers,
      })
        .annotate(Does, 'Says that the person looks at a listing now')
        .annotate(Access, mayDecide),
      HttpApiEndpoint.delete('leave', '/looks', {
        params: inMarket,
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(Does, 'Says that they look at none any more')
        .annotate(Access, mayDecide),
      HttpApiEndpoint.put('ask', '/second-looks/:listingId', {
        params: aboutListing,
        payload: Schema.Struct({ question: textUpTo(1000, 1) }),
        ...answers,
      })
        .annotate(Does, 'Asks a colleague for a second look at a listing')
        .annotate(Access, mayDecide),
      HttpApiEndpoint.delete('takeBack', '/second-looks/:listingId', {
        params: aboutListing,
        ...answers,
      })
        .annotate(Does, 'Takes that question back')
        .annotate(Access, mayDecide),
    )
    .prefix(`${areaPath('operations')}/moderation`)
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  ModerationApi,
  'moderation',
  Effect.fnUntraced(function* (all) {
    const deskOf = yield* forEachMarket(makeModerationDesk);

    /** Whoever sent the request, at the desk of their market. */
    const atDesk = Effect.gen(function* () {
      const { user } = yield* signedIn;
      const market = yield* CurrentAreaMarket;
      return { user, market, desk: yield* deskOf(market) };
    });

    /** What is decided doesn't need a second look anymore. */
    const seen = Effect.gen(function* () {
      const { user, market, desk } = yield* atDesk;
      const waiting = yield* desk.waiting;
      const listings = yield* market.data.find('listing', waiting);
      for (const listingId of waiting) {
        const listing = listings.find(({ id }) => id === listingId);
        if (listing?.['status'] !== 'review') yield* desk.takeBack(listingId);
      }
      return yield* desk.seenBy(user);
    });

    return all
      .handle('desk', () => seen)
      .handle(
        'look',
        Effect.fnUntraced(function* ({ params: { listingId } }) {
          yield* checkWaits(listingId);
          const { user, desk } = yield* atDesk;
          yield* desk.look(user, listingId);
          return yield* seen;
        }),
      )
      .handle('leave', () =>
        Effect.flatMap(atDesk, ({ user, desk }) => desk.leave(user)),
      )
      .handle(
        'ask',
        Effect.fnUntraced(function* ({ params: { listingId }, payload }) {
          yield* checkWaits(listingId);
          const { user, desk } = yield* atDesk;
          yield* desk.ask(user, listingId, payload.question.trim());
          return yield* seen;
        }),
      )
      .handle(
        'takeBack',
        Effect.fnUntraced(function* ({ params: { listingId } }) {
          const { user, desk } = yield* atDesk;
          if ((yield* desk.askedBy(listingId))?.id !== user.id) {
            return yield* new Forbidden({
              message: 'Only who asked can take it back',
            });
          }
          yield* desk.takeBack(listingId);
          return yield* seen;
        }),
      );
  }),
);

const checkWaits = Effect.fnUntraced(function* (listingId: string) {
  const { data } = yield* CurrentAreaMarket;
  const listing = yield* data.findOne('listing', listingId);
  if (listing['status'] !== 'review') {
    return yield* new Conflict({
      message: 'Somebody has decided about it already',
    });
  }
});

/** How people who check listings share the work: `/desk`, `/looks`, `/second-looks`. */
export const moderationRoutes = routesOf(ModerationApi).pipe(
  Layer.provide(handlers),
);
