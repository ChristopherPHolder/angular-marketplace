import { FastifyRequest } from 'fastify';
import {
  ClosingRequest,
  ClosingState,
  LEAVING_REASONS,
  OWN_RECORDS,
  OwnRecords,
  RecordCount,
  isTheirs,
} from '@marketplace/account/privacy/util';
import { HttpError, item, nothing } from '@marketplace/server/http';
import { AreaPlugin, MarketItem } from '@marketplace/server/plugins';
import {
  requireConfirmed,
  requireSignedIn,
  signedInOnly,
} from '@marketplace/server/session';
import { Closings } from './closings';
import { KINDS_TO_FINISH, isUnfinished } from './open-records';

const HOUR = 60 * 60 * 1000;

const counts = {
  type: 'array',
  items: {
    type: 'object',
    properties: { kind: { type: 'string' }, count: { type: 'integer' } },
  },
} as const;
const closing = {
  type: 'object',
  properties: {
    askedAt: { type: 'string' },
    closesAt: { type: 'string' },
  },
} as const;
const closingState = {
  type: 'object',
  properties: { open: counts, closing },
} as const;
const closingRequest = {
  type: 'object',
  additionalProperties: false,
  properties: {
    reason: { type: 'string', enum: LEAVING_REASONS.map(({ value }) => value) },
    text: { type: 'string', maxLength: 1000 },
  },
} as const;

/** Everything about oneself, to take away or to leave behind. */
export const privacyRoutes: AreaPlugin = async (app, { marketOf }) => {
  const closings = new Closings();
  const timer = setInterval(() => {
    closings.closeDue().catch((error) => app.log.error(error));
  }, HOUR);
  // Waiting for this must not keep the server from stopping.
  timer.unref();
  app.addHook('onClose', async () => clearInterval(timer));

  /** Only what belongs to whoever asks. */
  const recordsOf = async (
    request: FastifyRequest,
    records: OwnRecords,
  ): Promise<readonly MarketItem[]> => {
    const { user } = requireSignedIn(request.visitor);
    const all = await marketOf(request).data.all(records.kind);
    return all.filter((one) => isTheirs(records, one, user.id));
  };
  const countAll = (
    request: FastifyRequest,
    kinds: readonly OwnRecords[],
    counts: (kind: string, one: MarketItem) => boolean = () => true,
  ): Promise<readonly RecordCount[]> =>
    Promise.all(
      kinds.map(async (records) => ({
        kind: records.kind,
        count: (await recordsOf(request, records)).filter((one) =>
          counts(records.kind, one),
        ).length,
      })),
    );
  const stateFor = async (request: FastifyRequest): Promise<ClosingState> => {
    const { user } = requireSignedIn(request.visitor);
    const unfinished = await countAll(
      request,
      OWN_RECORDS.filter(({ kind }) => KINDS_TO_FINISH.includes(kind)),
      isUnfinished,
    );
    return {
      open: unfinished.filter(({ count }) => count > 0),
      closing: closings.of(marketOf(request), user.id),
    };
  };

  app.get(
    '/records',
    { onRequest: signedInOnly, schema: { response: { 200: counts } } },
    (request) => countAll(request, OWN_RECORDS),
  );

  app.get<{ Params: { kind: string } }>(
    '/records/:kind',
    {
      onRequest: signedInOnly,
      schema: { response: { 200: { type: 'array', items: item } } },
    },
    async (request) => {
      const records = OWN_RECORDS.find(
        ({ kind }) => kind === request.params.kind,
      );
      if (!records) throw new HttpError(404, "This doesn't exist");
      return recordsOf(request, records);
    },
  );

  app.get(
    '/closing',
    { onRequest: signedInOnly, schema: { response: { 200: closingState } } },
    stateFor,
  );

  app.post<{ Body: ClosingRequest }>(
    '/closing',
    {
      onRequest: async ({ visitor }) => void requireConfirmed(visitor),
      schema: { body: closingRequest, response: { 200: closingState } },
    },
    async (request) => {
      const { session, user } = requireConfirmed(request.visitor);
      if (session.person.isShared) {
        throw new HttpError(409, 'Several people share this account');
      }
      const { open } = await stateFor(request);
      if (open.length) throw new HttpError(409, 'Something is still open');
      const closing = closings.ask(marketOf(request), user.id, request.body);
      return { open, closing };
    },
  );

  app.delete(
    '/closing',
    { onRequest: signedInOnly, schema: { response: { 204: nothing } } },
    async (request, reply) => {
      const { user } = requireSignedIn(request.visitor);
      closings.takeBack(marketOf(request), user.id);
      reply.code(204);
    },
  );
};
