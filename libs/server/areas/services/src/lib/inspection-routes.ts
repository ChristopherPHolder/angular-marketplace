import { Clock, DateTime, Effect, Layer, Schema, Semaphore } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import type { Booking } from '@marketplace/entities/booking/model';
import type { Listing } from '@marketplace/entities/listing/model';
import {
  Conflict,
  NotFound,
  answerOf,
  day,
  item,
  oneOf,
  refusals,
} from '@marketplace/server/http';
import {
  AreaMarket,
  CurrentAreaMarket,
  InAreaMarket,
  areaPath,
  inMarket,
} from '@marketplace/server/plugins';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import {
  INSPECTION_PLANS,
  InspectionReport,
  inspectionPlan,
  inspectionTimes,
  visitDays,
  visitTimes,
} from '@marketplace/services/inspections/util';
import { id, publicListing, today } from './common';
import { madeUpReport } from './made-up-report';

const InspectionsApi = HttpApi.make('inspections').add(
  HttpApiGroup.make('inspections')
    .add(
      HttpApiEndpoint.post('book', '/inspections', {
        params: inMarket,
        payload: Schema.Struct({
          plan: oneOf(INSPECTION_PLANS.map((plan) => plan.id)),
          listingId: id,
          day,
          time: Schema.String.check(Schema.isPattern(/^\d{2}:\d{2}$/)),
        }),
        success: item.pipe(HttpApiSchema.status(201)),
        error: refusals,
      }),
      HttpApiEndpoint.get('report', '/inspections/:bookingId/report', {
        params: { ...inMarket, bookingId: id },
        success: answerOf<InspectionReport>(),
        error: refusals,
      }),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .add(
      // Only when inspectors are busy, not with whom.
      HttpApiEndpoint.get('visits', '/visits', {
        params: inMarket,
        query: { day },
        success: Schema.Array(
          Schema.Struct({ startsAt: Schema.String, endsAt: Schema.String }),
        ),
        error: refusals,
      }),
    )
    .prefix(areaPath('services'))
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  InspectionsApi,
  'inspections',
  Effect.fnUntraced(function* (all) {
    // Two who want the same time must not both find it free.
    const oneAtATime = yield* Semaphore.make(1);
    return all
      .handle(
        'visits',
        Effect.fnUntraced(function* ({ query }) {
          return yield* visitsOn(yield* CurrentAreaMarket, query.day);
        }),
      )
      .handle(
        'book',
        Effect.fnUntraced(function* ({ payload: { listingId, ...wish } }) {
          const visitor = yield* signedIn;
          const market = yield* CurrentAreaMarket;
          const listing = yield* publicListing(market, listingId);
          const plan = inspectionPlan(wish.plan);
          const { from, to } = visitDays(yield* today);
          const free = visitTimes(
            wish.day,
            plan.minutes,
            yield* visitsOn(market, wish.day),
          );
          if (wish.day < from || wish.day > to || !free.includes(wish.time)) {
            return yield* new Conflict({
              message: 'Somebody else took this time',
            });
          }
          const { currency } = yield* market.configuration;
          return yield* market.data.create(
            'booking',
            {
              kind: 'appointment',
              status: 'confirmed',
              listingId,
              guestId: visitor.user.id,
              people: 1,
              place: listing?.location.city ?? '',
              note: plan.name,
              total: { amount: plan.price, currency },
              ...inspectionTimes(
                plan,
                DateTime.toDateUtc(
                  DateTime.makeUnsafe(`${wish.day}T${wish.time}:00Z`),
                ),
              ),
            },
            visitor,
          );
        }, oneAtATime.withPermit),
      )
      .handle(
        'report',
        Effect.fnUntraced(function* ({ params }) {
          const { user } = yield* signedIn;
          const { data } = yield* CurrentAreaMarket;
          const found = yield* data.findOne('booking', params.bookingId);
          const booking = found as unknown as Booking;
          const isTheirs = booking.guestId === user.id;
          const isDone =
            booking.kind === 'appointment' &&
            ['confirmed', 'completed'].includes(booking.status) &&
            Date.parse(booking.endsAt) <= (yield* Clock.currentTimeMillis);
          if (!isTheirs || !isDone) {
            return yield* new NotFound({ message: 'There is no report yet' });
          }
          const [listing] = yield* data.find('listing', [booking.listingId]);
          return madeUpReport(
            booking,
            listing as unknown as Listing | undefined,
          );
        }),
      );
  }),
);

/** When inspectors come, and what they found. */
export const inspectionRoutes = HttpApiBuilder.layer(InspectionsApi).pipe(
  Layer.provide(handlers),
);

const visitsOn = Effect.fnUntraced(function* (
  { data }: AreaMarket,
  day: string,
) {
  const appointments = (yield* data.all('booking', {
    filters: { kind: 'appointment' },
  })) as unknown as readonly Booking[];
  return appointments
    .filter(
      ({ status, startsAt }) =>
        status === 'confirmed' && startsAt.slice(0, 10) === day,
    )
    .map(({ startsAt, endsAt }) => ({ startsAt, endsAt }));
});
