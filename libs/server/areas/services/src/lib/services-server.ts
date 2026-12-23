import { FastifyRequest } from 'fastify';
import type { Booking } from '@marketplace/entities/booking/model';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Quote } from '@marketplace/entities/quote/model';
import { HttpError, anyObject } from '@marketplace/server/http';
import { AreaMarket, AreaPlugin } from '@marketplace/server/plugins';
import { requireSignedIn } from '@marketplace/server/session';
import {
  INSPECTION_PLANS,
  Visit,
  inspectionPlan,
  inspectionTimes,
  visitDays,
  visitTimes,
} from '@marketplace/services/inspections/util';
import {
  InsuranceChoice,
  RISKS,
  Risk,
  payoutFor,
} from '@marketplace/services/insurance/util';
import { progressOf } from '@marketplace/services/paperwork/util';
import { addDays, toDay } from '@marketplace/toolkit/dates';
import { handovers } from './handovers';
import { madeUpReport } from './made-up-report';
import { Choice, OFFER_MAKERS } from './offer-makers';
import { ServiceFiles } from './service-files';

/** What everybody may see, and so ask about. Also after somebody bought it. */
const PUBLIC: readonly string[] = ['live', 'reserved', 'sold'];
/** How long a price holds. */
const DAYS_TO_THINK = 14;

const day = { type: 'string', format: 'date' } as const;
const id = { type: 'string', maxLength: 200 } as const;
const quoteParams = {
  type: 'object',
  required: ['quoteId'],
  properties: { quoteId: id },
} as const;
interface QuoteParams {
  readonly quoteId: string;
}

/**
 * What banks, insurers, drivers, offices and inspectors answer. Everybody only
 * sees what is about themselves.
 */
export const servicesServer: AreaPlugin = async (app, options) => {
  const { marketOf } = options;
  const files = new ServiceFiles();
  await handovers(app, options);

  for (const [kind, { choice, make }] of Object.entries(OFFER_MAKERS)) {
    app.post<{ Body: { choice: Choice; listingId?: string } }>(
      `/offers/${kind}`,
      {
        onRequest: async ({ visitor }) => void requireSignedIn(visitor),
        schema: {
          body: {
            type: 'object',
            required: ['choice'],
            properties: { choice, listingId: id },
            additionalProperties: false,
          },
          response: { 201: anyObject },
        },
      },
      async (request, reply) => {
        const { user } = requireSignedIn(request.visitor);
        const market = marketOf(request);
        const listing = await publicListing(market, request.body.listingId);
        const { currency } = market.configuration;
        const offer = make(request.body.choice, {
          listing,
          money: (amount) => ({ amount, currency }),
        });
        const quote = await market.data.create(
          'quote',
          {
            ...offer,
            kind,
            customerId: user.id,
            ...(listing && { listingId: listing.id }),
            validUntil: addDays(toDay(new Date()), DAYS_TO_THINK),
          },
          request.visitor,
        );
        files.open(market, quote.id, request.body.choice);
        reply.code(201);
        return quote;
      },
    );
  }

  app.get<{ Params: QuoteParams }>(
    '/files/:quoteId',
    { schema: { params: quoteParams, response: { 200: anyObject } } },
    async (request) => {
      const { market, quote } = await ownQuote(request);
      return files.find(market, quote);
    },
  );

  app.post<{
    Params: QuoteParams;
    Body: { risk: Risk; happenedOn: string; cost: number; text: string };
  }>(
    '/files/:quoteId/damages',
    {
      schema: {
        params: quoteParams,
        body: {
          type: 'object',
          required: ['risk', 'happenedOn', 'cost', 'text'],
          properties: {
            risk: { enum: RISKS },
            happenedOn: day,
            cost: { type: 'number', minimum: 1, maximum: 10_000_000 },
            text: { type: 'string', maxLength: 2000 },
          },
          additionalProperties: false,
        },
        response: { 201: anyObject },
      },
    },
    async (request, reply) => {
      const { market, quote } = await ownQuote(request, 'insurance');
      const { risk, happenedOn, cost, text } = request.body;
      if (quote.status !== 'accepted') {
        throw new HttpError(409, 'This insurance isn’t running');
      }
      if (happenedOn > toDay(new Date())) {
        throw new HttpError(422, 'That day hasn’t come yet');
      }
      const { choice, damages } = await files.find(market, quote);
      const { pays } = payoutFor(
        choice as unknown as InsuranceChoice,
        risk,
        cost,
      );
      const damage = {
        id: String(damages.length + 1),
        risk,
        happenedOn,
        cost,
        text,
        pays,
      };
      reply.code(201);
      return files.change(market, quote.id, { damages: [damage, ...damages] });
    },
  );

  app.post<{ Params: QuoteParams; Body: { paper: string; file: string } }>(
    '/files/:quoteId/papers',
    {
      schema: {
        params: quoteParams,
        body: {
          type: 'object',
          required: ['paper', 'file'],
          properties: { paper: id, file: id },
          additionalProperties: false,
        },
        response: { 201: anyObject },
      },
    },
    async (request, reply) => {
      const { market, quote } = await ownQuote(request, 'paperwork');
      const { choice, handedIn } = await files.find(market, quote);
      const { paper, file } = request.body;
      const { job } = progressOf({ job: String(choice['job']), handedIn });
      if (!job.needs.includes(paper)) {
        throw new HttpError(422, 'We don’t need this one');
      }
      reply.code(201);
      return files.change(market, quote.id, {
        handedIn: [
          ...handedIn.filter((one) => one.paper !== paper),
          { paper, file, day: toDay(new Date()) },
        ],
      });
    },
  );

  // Only when inspectors are busy, not with whom.
  app.get<{ Querystring: { day: string } }>(
    '/visits',
    {
      schema: {
        querystring: {
          type: 'object',
          required: ['day'],
          properties: { day },
        },
      },
    },
    async (request) => visitsOn(marketOf(request), request.query.day),
  );

  app.post<{
    Body: { plan: string; listingId: string; day: string; time: string };
  }>(
    '/inspections',
    {
      onRequest: async ({ visitor }) => void requireSignedIn(visitor),
      schema: {
        body: {
          type: 'object',
          required: ['plan', 'listingId', 'day', 'time'],
          properties: {
            plan: { enum: INSPECTION_PLANS.map((plan) => plan.id) },
            listingId: id,
            day,
            time: { type: 'string', pattern: '^\\d{2}:\\d{2}$' },
          },
          additionalProperties: false,
        },
        response: { 201: anyObject },
      },
    },
    async (request, reply) => {
      const { user } = requireSignedIn(request.visitor);
      const market = marketOf(request);
      const { listingId, ...wish } = request.body;
      const listing = await publicListing(market, listingId);
      const plan = inspectionPlan(wish.plan);
      const { from, to } = visitDays(toDay(new Date()));
      const free = visitTimes(
        wish.day,
        plan.minutes,
        await visitsOn(market, wish.day),
      );
      if (wish.day < from || wish.day > to || !free.includes(wish.time)) {
        throw new HttpError(409, 'Somebody else took this time');
      }
      const { currency } = market.configuration;
      reply.code(201);
      return market.data.create(
        'booking',
        {
          kind: 'appointment',
          status: 'confirmed',
          listingId,
          guestId: user.id,
          people: 1,
          place: listing?.location.city ?? '',
          note: plan.name,
          total: { amount: plan.price, currency },
          ...inspectionTimes(plan, new Date(`${wish.day}T${wish.time}:00Z`)),
        },
        request.visitor,
      );
    },
  );

  app.get<{ Params: { bookingId: string } }>(
    '/inspections/:bookingId/report',
    {
      schema: {
        params: {
          type: 'object',
          required: ['bookingId'],
          properties: { bookingId: id },
        },
        response: { 200: anyObject },
      },
    },
    async (request) => {
      const { user } = requireSignedIn(request.visitor);
      const { data } = marketOf(request);
      const booking = (await data.findOne(
        'booking',
        request.params.bookingId,
      )) as unknown as Booking;
      const isTheirs = booking.guestId === user.id;
      const isDone =
        booking.kind === 'appointment' &&
        ['confirmed', 'completed'].includes(booking.status) &&
        Date.parse(booking.endsAt) <= Date.now();
      if (!isTheirs || !isDone) {
        throw new HttpError(404, 'There is no report yet');
      }
      const [listing] = await data.find('listing', [booking.listingId]);
      return madeUpReport(booking, listing as unknown as Listing | undefined);
    },
  );

  /** Somebody else's looks the same as one that doesn't exist. */
  async function ownQuote(
    request: FastifyRequest<{ Params: QuoteParams }>,
    kind?: Quote['kind'],
  ) {
    const { user } = requireSignedIn(request.visitor);
    const market = marketOf(request);
    const quote = (await market.data.findOne(
      'quote',
      request.params.quoteId,
    )) as unknown as Quote;
    if (quote.customerId !== user.id || (kind && quote.kind !== kind)) {
      throw new HttpError(404, "This doesn't exist");
    }
    return { market, quote };
  }
};

async function publicListing(
  { data }: AreaMarket,
  listingId: string | undefined,
): Promise<Listing | undefined> {
  if (!listingId) return undefined;
  const listing = await data.findOne('listing', listingId);
  if (!PUBLIC.includes(String(listing['status']))) {
    throw new HttpError(404, "This doesn't exist");
  }
  return listing as unknown as Listing;
}

async function visitsOn(
  { data }: AreaMarket,
  day: string,
): Promise<readonly Visit[]> {
  const appointments = (await data.all('booking', {
    filters: { kind: 'appointment' },
  })) as unknown as readonly Booking[];
  return appointments
    .filter(
      ({ status, startsAt }) =>
        status === 'confirmed' && startsAt.slice(0, 10) === day,
    )
    .map(({ startsAt, endsAt }) => ({ startsAt, endsAt }));
}
