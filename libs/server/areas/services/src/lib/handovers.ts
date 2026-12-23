import type { Booking } from '@marketplace/entities/booking/model';
import { HttpError, anyObject } from '@marketplace/server/http';
import { AreaMarket, AreaPlugin } from '@marketplace/server/plugins';
import { requireSignedIn } from '@marketplace/server/session';
import {
  HANDOVER_POINTS,
  Handover,
  HandoverMark,
  HandoverMoment,
  nextMoment,
} from '@marketplace/services/rentals/util';

interface BookingParams {
  readonly bookingId: string;
}

const params = {
  type: 'object',
  required: ['bookingId'],
  properties: { bookingId: { type: 'string', maxLength: 200 } },
} as const;

/**
 * What both saw when something went and when it came back. In memory: a client
 * keeps it with the pictures. Nobody changes what is signed.
 */
export const handovers: AreaPlugin = async (app, { marketOf }) => {
  const signed = new WeakMap<AreaMarket, Map<string, Handover>>();

  app.get<{ Params: BookingParams }>(
    '/rentals/:bookingId/handover',
    { schema: { params, response: { 200: anyObject } } },
    async (request) => {
      const { user } = requireSignedIn(request.visitor);
      const market = marketOf(request);
      const { id } = await rentalOf(market, request.params.bookingId, user.id);
      return signed.get(market)?.get(id) ?? {};
    },
  );

  app.post<{
    Params: BookingParams;
    Body: {
      moment: HandoverMoment;
      marks: readonly HandoverMark[];
      pictures: number;
    };
  }>(
    '/rentals/:bookingId/handover',
    {
      schema: {
        params,
        body: {
          type: 'object',
          required: ['moment', 'marks', 'pictures'],
          properties: {
            moment: { enum: ['pickUp', 'giveBack'] },
            marks: {
              type: 'array',
              maxItems: HANDOVER_POINTS.length,
              items: {
                type: 'object',
                required: ['point', 'note'],
                properties: {
                  point: { enum: HANDOVER_POINTS },
                  note: { type: 'string', minLength: 1, maxLength: 200 },
                },
                additionalProperties: false,
              },
            },
            pictures: { type: 'integer', minimum: 0, maximum: 20 },
          },
          additionalProperties: false,
        },
        response: { 201: anyObject },
      },
    },
    async (request, reply) => {
      const { user } = requireSignedIn(request.visitor);
      const market = marketOf(request);
      const { id, startsAt } = await rentalOf(
        market,
        request.params.bookingId,
        user.id,
      );
      const now = new Date().toISOString();
      if (startsAt.slice(0, 10) > now.slice(0, 10)) {
        throw new HttpError(409, 'It is still with its owner');
      }
      const { moment, marks, pictures } = request.body;
      const before = signed.get(market)?.get(id) ?? {};
      if (nextMoment(before) !== moment) {
        throw new HttpError(409, 'Both of you signed this already');
      }
      const after = { ...before, [moment]: { at: now, marks, pictures } };
      signed.set(market, new Map(signed.get(market)).set(id, after));
      reply.code(201);
      return after;
    },
  );
};

/** Somebody else's looks the same as one that doesn't exist. */
async function rentalOf(
  { data }: AreaMarket,
  bookingId: string,
  guestId: string,
): Promise<Booking> {
  const booking = (await data.findOne(
    'booking',
    bookingId,
  )) as unknown as Booking;
  const isRental =
    ['stay', 'reservation'].includes(booking.kind) &&
    ['confirmed', 'completed'].includes(booking.status);
  if (booking.guestId !== guestId || !isRental) {
    throw new HttpError(404, "This doesn't exist");
  }
  return booking;
}
