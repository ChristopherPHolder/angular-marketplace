import { FastifyRequest } from 'fastify';
import type {
  Admission,
  DoorDesk,
  HoldDetails,
  HoldRequest,
  PlaceDesk,
  Scan,
} from '@marketplace/entities/ticket/contract';
import type { Ticket } from '@marketplace/entities/ticket/model';
import type { VenueEvent } from '@marketplace/entities/venue-event/model';
import { HttpError } from '@marketplace/server/http';
import { AreaMarket, AreaPlugin } from '@marketplace/server/plugins';
import { can, requirePermission } from '@marketplace/server/session';
import { OpenHolds } from './open-holds';

/** Long enough to pay, short enough for whoever waits for these seats. */
const HOLD_MINUTES = 10;
const DESK = 'venues.box-office.manage';
const DOOR = 'venues.entry.manage';

const id = { type: 'string', minLength: 1, maxLength: 200 } as const;
const codeParams = {
  type: 'object',
  required: ['code'],
  properties: { code: id },
} as const;
interface CodeParams {
  readonly code: string;
}

interface OwnState {
  readonly holds: OpenHolds;
  /** What the door said to each scan. */
  readonly scans: Map<string, Admission>;
}

/** Sells each place once, and lets each ticket in once. */
export const venuesServer: AreaPlugin = async (app, { marketOf }) => {
  const states = new WeakMap<AreaMarket, OwnState>();
  const stateOf = (request: FastifyRequest): OwnState => {
    const market = marketOf(request);
    const state = states.get(market) ?? {
      holds: new OpenHolds(),
      scans: new Map(),
    };
    states.set(market, state);
    return state;
  };
  const deskOf = (request: FastifyRequest): PlaceDesk & DoorDesk => {
    const desk = marketOf(request).data.service<PlaceDesk & DoorDesk>('ticket');
    if (!desk?.hold) throw new HttpError(405, 'There are no tickets here');
    return desk;
  };

  app.post<{ Body: HoldRequest }>(
    '/place-holds',
    {
      schema: {
        body: {
          type: 'object',
          required: ['eventId', 'places'],
          properties: {
            eventId: id,
            places: { type: 'array', minItems: 1, maxItems: 50, items: id },
            reduced: { type: 'array', maxItems: 50, items: id },
            keepRest: { type: 'boolean' },
            buyerId: id,
            minutes: { type: 'number', minimum: 1, maximum: 60 },
          },
        },
      },
    },
    async (request) => {
      const { visitor, body } = request;
      const isStaff = can(visitor, DESK);
      const { eventId, places, reduced, keepRest } = body;
      const minutes = isStaff ? (body.minutes ?? HOLD_MINUTES) : HOLD_MINUTES;
      const desk = deskOf(request);
      const event = (await marketOf(request).data.findOne(
        'venue-event',
        eventId,
      )) as unknown as VenueEvent;
      const { holds } = stateOf(request);
      const who = visitor.user?.id ?? request.ip;
      const begun = holds.begin(
        who,
        { eventId, places: places.length },
        { most: isStaff ? Infinity : event.ticketsEach, minutes },
      );
      if (!begun) {
        throw new HttpError(409, 'You already hold as many places as one may');
      }
      try {
        const answer = await desk.hold({
          eventId,
          places,
          reduced,
          keepRest,
          minutes,
          // Nobody else gets to say who buys.
          buyerId: isStaff ? body.buyerId : visitor.user?.id,
        });
        if (answer.holdCode) begun.code = answer.holdCode;
        else holds.end(who, begun);
        // The code opens the door. It isn't theirs before they paid.
        return { ...answer, tickets: answer.tickets.map(withoutCode) };
      } catch (error) {
        holds.end(who, begun);
        throw error;
      }
    },
  );

  app.delete<{ Params: CodeParams }>(
    '/place-holds/:code',
    { schema: { params: codeParams } },
    async (request, reply) => {
      const { code } = request.params;
      await deskOf(request).release(code);
      stateOf(request).holds.endByCode(code);
      return reply.code(204).send();
    },
  );

  // Only for whoever takes the money themselves. An order pays for what people buy online.
  app.post<{ Params: CodeParams; Body: HoldDetails }>(
    '/place-holds/:code/tickets',
    {
      onRequest: async ({ visitor }) => requirePermission(visitor, DESK),
      schema: {
        params: codeParams,
        body: {
          type: 'object',
          properties: {
            buyerId: id,
            holderNames: {
              type: 'array',
              maxItems: 50,
              items: { type: 'string', maxLength: 120 },
            },
            channel: { enum: ['online', 'door', 'guest', 'season'] },
            desk: { type: 'string', maxLength: 80 },
            paidWith: { enum: ['cash', 'card'] },
          },
        },
      },
    },
    async (request) => {
      const { code } = request.params;
      const items = await deskOf(request).confirm(code, request.body);
      stateOf(request).holds.endByCode(code);
      marketOf(request).audit.add(
        request.visitor,
        'Sold tickets',
        items.map(({ number }) => number).join(', '),
      );
      return { items };
    },
  );

  // Several at once: a phone at the door sends what it read without a connection.
  app.post<{ Body: { eventId: string; scans: readonly Scan[] } }>(
    '/admissions',
    {
      onRequest: async ({ visitor }) => requirePermission(visitor, DOOR),
      schema: {
        body: {
          type: 'object',
          required: ['eventId', 'scans'],
          properties: {
            eventId: id,
            scans: {
              type: 'array',
              minItems: 1,
              maxItems: 500,
              items: {
                type: 'object',
                required: ['id', 'code', 'at'],
                properties: {
                  id,
                  code: id,
                  at: { type: 'string', format: 'date-time' },
                  gate: { type: 'string', maxLength: 80 },
                  leaves: { type: 'boolean' },
                },
              },
            },
          },
        },
      },
    },
    async (request) => {
      const { eventId, scans } = request.body;
      const desk = deskOf(request);
      const known = stateOf(request).scans;
      const items: Admission[] = [];
      for (const scan of scans) {
        const key = `${eventId} ${scan.id}`;
        // The answer got lost on its way. A second look would say "already inside".
        const answer = known.get(key) ?? (await desk.admit(eventId, scan));
        known.set(key, answer);
        items.push(answer);
      }
      return { items };
    },
  );
};

const withoutCode = (ticket: Ticket): Ticket => ({
  ...ticket,
  code: undefined,
});
