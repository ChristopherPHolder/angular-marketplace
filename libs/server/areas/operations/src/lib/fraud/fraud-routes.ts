import { FastifyRequest } from 'fastify';
import {
  Payment,
  canPaymentBecome,
  isPaymentOpen,
} from '@marketplace/entities/payment/model';
import {
  FraudDecision,
  FraudRules,
  readFraudRules,
} from '@marketplace/operations/fraud/util';
import { HttpError, anyObject, sourceId } from '@marketplace/server/http';
import { AreaMarket, AreaPlugin } from '@marketplace/server/plugins';
import {
  Visitor,
  can,
  requirePermission,
  requireSignedIn,
} from '@marketplace/server/session';
import { FraudWatch } from './fraud-watch';

const LOOK = 'operations.fraud.view';
const DECIDE = 'operations.fraud.manage';

interface About {
  readonly userId: string;
}

const params = {
  type: 'object',
  properties: { userId: sourceId },
} as const;

/**
 * Accounts whose payments look wrong: `/cases`, `/rules`, and `/past`, to try
 * rules on. Everything about people is only for those who fight fraud.
 */
export const fraudRoutes: AreaPlugin = async (app, { marketOf }) => {
  const watches = new WeakMap<AreaMarket, FraudWatch>();
  const watchOf = (request: FastifyRequest) => {
    const market = marketOf(request);
    const watch = watches.get(market) ?? new FraudWatch(market.data);
    watches.set(market, watch);
    return watch;
  };
  const mayLook = async ({ visitor }: FastifyRequest) => {
    if (!can(visitor, DECIDE)) requirePermission(visitor, LOOK);
  };
  const mayDecide = async ({ visitor }: FastifyRequest) =>
    requirePermission(visitor, DECIDE);
  const fileOf = async (request: FastifyRequest, userId: string) => {
    const file = await watchOf(request).file(userId);
    if (!file) throw new HttpError(404, "This doesn't exist");
    return file;
  };

  app.get('/cases', { onRequest: mayLook }, (request) =>
    watchOf(request).cases(),
  );

  app.get<{ Params: About }>(
    '/cases/:userId',
    { onRequest: mayLook, schema: { params } },
    (request) => fileOf(request, request.params.userId),
  );

  app.put<{ Params: About }>(
    '/cases/:userId/taker',
    { onRequest: mayDecide, schema: { params } },
    async (request) => {
      const { user } = requireSignedIn(request.visitor);
      const { userId } = request.params;
      await fileOf(request, userId);
      watchOf(request).take(userId, { id: user.id, name: user.name });
      return fileOf(request, userId);
    },
  );

  app.delete<{ Params: About }>(
    '/cases/:userId/taker',
    { onRequest: mayDecide, schema: { params } },
    async (request, reply) => {
      const { user } = requireSignedIn(request.visitor);
      const { userId } = request.params;
      const watch = watchOf(request);
      if (watch.takenBy(userId)?.id !== user.id) {
        throw new HttpError(403, 'Only who took it can give it back');
      }
      watch.giveBack(userId);
      return reply.code(204).send();
    },
  );

  app.post<{ Params: About; Body: FraudDecision }>(
    '/cases/:userId/decisions',
    {
      onRequest: mayDecide,
      schema: {
        params,
        body: {
          type: 'object',
          required: ['verdict', 'reason'],
          additionalProperties: false,
          properties: {
            verdict: { enum: ['fine', 'watch', 'block'] },
            reason: { type: 'string', minLength: 1, maxLength: 2000 },
          },
        },
      },
    },
    async (request) => {
      const { visitor } = request;
      const { userId } = request.params;
      const { verdict, reason } = request.body;
      const market = marketOf(request);
      const { name } = await fileOf(request, userId);
      const { user } = requireSignedIn(visitor);
      if (user.id === userId) {
        throw new HttpError(403, 'Somebody else has to decide about you');
      }
      if (verdict === 'block') await block(market, userId, visitor);
      watchOf(request).settle(userId, request.body, user);
      market.audit.add(visitor, `${DID[verdict]}: ${reason}`, name);
      return fileOf(request, userId);
    },
  );

  app.get(
    '/rules',
    { onRequest: mayLook },
    (request) => watchOf(request).rules,
  );

  app.put<{ Body: FraudRules }>(
    '/rules',
    { onRequest: mayDecide, bodyLimit: 64 * 1024, schema: { body: anyObject } },
    async (request) => {
      const watch = watchOf(request);
      watch.rules = readFraudRules(request.body);
      marketOf(request).audit.add(
        request.visitor,
        'Changed the settings',
        'Fraud rules',
      );
      return watch.rules;
    },
  );

  app.get('/past', { onRequest: mayDecide }, (request) =>
    watchOf(request).past(),
  );
};

const DID = {
  fine: 'Found nothing wrong',
  watch: 'Keeps an eye on them',
  block: 'Blocked for fraud',
} as const;

/** The account first, so nothing new comes in while the payments are stopped. */
async function block(
  { data }: AreaMarket,
  userId: string,
  by: Visitor,
): Promise<void> {
  await data.change('user', userId, { status: 'blocked' }, by);
  const payments = (await data.all('payment', {
    filters: { payerId: userId },
  })) as unknown as readonly Payment[];
  const stoppable = payments.filter(
    (one) => isPaymentOpen(one) && canPaymentBecome(one, 'cancelled'),
  );
  for (const { id } of stoppable) {
    await data.change('payment', id, { status: 'cancelled' }, by);
  }
}
