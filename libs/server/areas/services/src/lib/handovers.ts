import { DateTime, Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import type { Booking } from '@marketplace/entities/booking/model';
import {
  Conflict,
  NotFound,
  answerOf,
  oneOf,
  refusals,
  textUpTo,
  wholeBetween,
  Does,
  NotForAgents,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  keptForEachMarket,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import {
  HANDOVER_POINTS,
  Handover,
  nextMoment,
} from '@marketplace/services/rentals/util';
import { id } from './common';

const PATH = '/rentals/:bookingId/handover';
const params = { ...inMarket, bookingId: id };
const handover = answerOf<Handover>();

const HandoversApi = HttpApi.make('handovers').add(
  HttpApiGroup.make('handovers')
    .add(
      HttpApiEndpoint.get('read', PATH, {
        params,
        success: handover,
        error: refusals,
      }).annotate(
        Does,
        'What both sides wrote down when something was handed over and when it came back',
      ),
      HttpApiEndpoint.post('sign', PATH, {
        params,
        payload: Schema.Struct({
          moment: oneOf(['pickUp', 'giveBack']),
          marks: Schema.Array(
            Schema.Struct({
              point: oneOf(HANDOVER_POINTS),
              note: textUpTo(200, 1),
            }),
          ).check(Schema.isMaxLength(HANDOVER_POINTS.length)),
          pictures: wholeBetween(0, 20),
        }),
        success: handover.pipe(HttpApiSchema.status(201)),
        error: refusals,
      }).annotate(NotForAgents, 'Nobody but the person signs for them'),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .prefix(areaPath('services'))
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  HandoversApi,
  'handovers',
  Effect.fnUntraced(function* (all) {
    const handoversIn =
      yield* keptForEachMarket<Handover>('services/handovers');
    return all
      .handle(
        'read',
        Effect.fnUntraced(function* ({ params }) {
          const { id } = yield* ownRental(params.bookingId);
          const signed = yield* handoversIn(yield* CurrentAreaMarket);
          return signed.get(id) ?? {};
        }),
      )
      .handle(
        'sign',
        Effect.fnUntraced(function* ({ params, payload }) {
          const { id, startsAt } = yield* ownRental(params.bookingId);
          const at = DateTime.formatIso(yield* DateTime.now);
          if (startsAt.slice(0, 10) > at.slice(0, 10)) {
            return yield* new Conflict({
              message: 'It is still with its owner',
            });
          }
          const { moment, marks, pictures } = payload;
          const signed = yield* handoversIn(yield* CurrentAreaMarket);
          const before = signed.get(id) ?? {};
          if (nextMoment(before) !== moment) {
            return yield* new Conflict({
              message: 'Both of you signed this already',
            });
          }
          const after = { ...before, [moment]: { at, marks, pictures } };
          signed.set(id, after);
          return after;
        }),
      );
  }),
);

/**
 * What both saw when something went and when it came back. Nobody changes what is
 * signed.
 */
export const handovers = routesOf(HandoversApi).pipe(Layer.provide(handlers));

/** Somebody else's looks the same as one that doesn't exist. */
const ownRental = Effect.fnUntraced(function* (bookingId: string) {
  const { user } = yield* signedIn;
  const { data } = yield* CurrentAreaMarket;
  const found = yield* data.findOne('booking', bookingId);
  const booking = found as unknown as Booking;
  const isRental =
    ['stay', 'reservation'].includes(booking.kind) &&
    ['confirmed', 'completed'].includes(booking.status);
  if (booking.guestId !== user.id || !isRental) return yield* new NotFound();
  return booking;
});
