import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { OnServer, SourceError } from '@marketplace/core/sources/util';
import type {
  Admission,
  DoorDesk,
  HoldAnswer,
  PlaceDesk,
} from '@marketplace/entities/ticket/contract';
import type { Ticket } from '@marketplace/entities/ticket/model';
import type { VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  Conflict,
  NotPossible,
  answerOf,
  clientAddress,
  numberBetween,
  oneOf,
  refusals,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  AreaPlugin,
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  forEachMarket,
  inMarket,
  keptForEachMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  can,
  onlyWith,
} from '@marketplace/server/session';
import { makeOpenHolds } from './open-holds';

/** Long enough to pay, short enough for whoever waits for these seats. */
const HOLD_MINUTES = 10;
const DESK = 'venues.box-office.manage';
const DOOR = 'venues.entry.manage';

const id = textUpTo(200, 1);
const listOf = <Items extends Schema.Constraint>(
  items: Items,
  most: number,
  least = 0,
) =>
  Schema.Array(items).check(
    Schema.isMinLength(least),
    Schema.isMaxLength(most),
  );
/** `2026-03-09T18:00:00Z`: without a zone nobody knows when that was. */
const moment = Schema.String.check(
  Schema.makeFilter(
    (text) =>
      /^\d{4}-\d{2}-\d{2}[t\s]\d{2}:\d{2}:\d{2}(\.\d+)?(z|[+-]\d{2}(:?\d{2})?)$/i.test(
        text,
      ) && !Number.isNaN(Date.parse(text)),
    { expected: 'a moment such as 2026-03-09T18:00:00Z' },
  ),
);
const heldPlaces = { ...inMarket, code: id };

const VenuesApi = HttpApi.make('venues').add(
  HttpApiGroup.make('venues')
    .add(
      HttpApiEndpoint.post('hold', '/place-holds', {
        params: inMarket,
        payload: Schema.Struct({
          eventId: id,
          places: listOf(id, 50, 1),
          reduced: Schema.optionalKey(listOf(id, 50)),
          keepRest: Schema.optionalKey(Schema.Boolean),
          buyerId: Schema.optionalKey(id),
          minutes: Schema.optionalKey(numberBetween(1, 60)),
        }),
        success: answerOf<HoldAnswer>(),
        error: refusals,
      }).annotate(
        Does,
        'Holds places at an event for a few minutes, so nobody else buys them',
      ),
      HttpApiEndpoint.delete('release', '/place-holds/:code', {
        params: heldPlaces,
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(Does, 'Lets go of held places'),
      // Only for whoever takes the money themselves. An order pays for what people buy online.
      HttpApiEndpoint.post('sell', '/place-holds/:code/tickets', {
        params: heldPlaces,
        payload: Schema.Struct({
          buyerId: Schema.optionalKey(id),
          holderNames: Schema.optionalKey(listOf(textUpTo(120), 50)),
          channel: Schema.optionalKey(
            oneOf(['online', 'door', 'guest', 'season']),
          ),
          desk: Schema.optionalKey(textUpTo(80)),
          paidWith: Schema.optionalKey(oneOf(['cash', 'card'])),
        }),
        success: answerOf<{ readonly items: readonly Ticket[] }>(),
        error: refusals,
      })
        .annotate(
          Does,
          'Sells held places at the desk, and makes their tickets',
        )
        .annotate(Access, onlyWith(DESK)),
      // Several at once: a phone at the door sends what it read without a connection.
      HttpApiEndpoint.post('admit', '/admissions', {
        params: inMarket,
        payload: Schema.Struct({
          eventId: id,
          scans: listOf(
            Schema.Struct({
              id,
              code: id,
              at: moment,
              gate: Schema.optionalKey(textUpTo(80)),
              leaves: Schema.optionalKey(Schema.Boolean),
            }),
            500,
            1,
          ),
        }),
        success: answerOf<{ readonly items: readonly Admission[] }>(),
        error: refusals,
      })
        .annotate(Does, 'Lets people in, or out, by the codes of their tickets')
        .annotate(Access, onlyWith(DOOR)),
    )
    .prefix(areaPath('venues'))
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  VenuesApi,
  'venues',
  Effect.fnUntraced(function* (all) {
    const holdsIn = yield* forEachMarket(makeOpenHolds);
    /** What the door is about to say to each scan, for two that ask at once. */
    const scansIn = yield* forEachMarket(() =>
      Effect.sync(
        () => new Map<string, Effect.Effect<Admission, SourceError>>(),
      ),
    );
    /** What it said. Kept: the phone may ask again much later, or another server. */
    const saidIn = yield* keptForEachMarket<Admission>('venues/scans');

    return all
      .handle(
        'hold',
        Effect.fnUntraced(function* ({ payload }) {
          const visitor = yield* CurrentVisitor;
          const market = yield* CurrentAreaMarket;
          const isStaff = can(visitor, DESK);
          const { eventId, places, reduced, keepRest } = payload;
          const minutes = isStaff
            ? (payload.minutes ?? HOLD_MINUTES)
            : HOLD_MINUTES;
          const desk = yield* ticketDesk;
          const event = (yield* market.data.findOne(
            'venue-event',
            eventId,
          )) as unknown as VenueEvent;
          const holds = yield* holdsIn(market);
          const who = visitor.user?.id ?? (yield* clientAddress);
          const begun = yield* holds.begin(
            who,
            { eventId, places: places.length },
            { most: isStaff ? Infinity : event.ticketsEach, minutes },
          );
          if (!begun) {
            return yield* new Conflict({
              message: 'You already hold as many places as one may',
            });
          }
          const answer = yield* desk
            .hold({
              eventId,
              places,
              reduced,
              keepRest,
              minutes,
              // Nobody else gets to say who buys.
              buyerId: isStaff ? payload.buyerId : visitor.user?.id,
            })
            .pipe(Effect.onError(() => holds.end(who, begun)));
          yield* answer.holdCode
            ? holds.giveCode(who, begun, answer.holdCode)
            : holds.end(who, begun);
          // The code opens the door. It isn't theirs before they paid.
          return { ...answer, tickets: answer.tickets.map(withoutCode) };
        }),
      )
      .handle(
        'release',
        Effect.fnUntraced(function* ({ params: { code } }) {
          yield* (yield* ticketDesk).release(code);
          const holds = yield* holdsIn(yield* CurrentAreaMarket);
          yield* holds.endByCode(code);
        }),
      )
      .handle(
        'sell',
        Effect.fnUntraced(function* ({ params: { code }, payload }) {
          const market = yield* CurrentAreaMarket;
          const items = yield* (yield* ticketDesk).confirm(code, payload);
          yield* (yield* holdsIn(market)).endByCode(code);
          yield* market.audit.add(
            yield* CurrentVisitor,
            'Sold tickets',
            items.map(({ number }) => number).join(', '),
          );
          return { items };
        }),
      )
      .handle(
        'admit',
        Effect.fnUntraced(function* ({ payload: { eventId, scans } }) {
          const desk = yield* ticketDesk;
          const market = yield* CurrentAreaMarket;
          const known = yield* scansIn(market);
          const said = yield* saidIn(market);
          const items = yield* Effect.forEach(
            scans,
            Effect.fnUntraced(function* (scan) {
              const key = `${eventId} ${scan.id}`;
              const before = said.get(key);
              if (before) return before;
              const asked = yield* Effect.cached(
                desk
                  .admit(eventId, scan)
                  // Whoever sends it again gets another chance.
                  .pipe(
                    Effect.onError(() => Effect.sync(() => known.delete(key))),
                  ),
              );
              // The answer got lost on its way. A second look would say "already inside".
              const answer = known.get(key) ?? asked;
              known.set(key, answer);
              const admission = yield* answer;
              said.set(key, admission);
              return admission;
            }),
          );
          return { items };
        }),
      );
  }),
);

/** Sells each place once, and lets each ticket in once. */
export const venuesServer: AreaPlugin = {
  area: 'venues',
  layer: routesOf(VenuesApi).pipe(Layer.provide(handlers)),
};

const ticketDesk = Effect.gen(function* () {
  const { data } = yield* CurrentAreaMarket;
  const desk = data.service<OnServer<PlaceDesk & DoorDesk>>('ticket');
  if (desk?.hold) return desk;
  return yield* new NotPossible({ message: 'There are no tickets here' });
});

const withoutCode = (ticket: Ticket): Ticket => ({
  ...ticket,
  code: undefined,
});
