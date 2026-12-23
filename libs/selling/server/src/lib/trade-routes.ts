import type { AreaPlugin } from '@marketplace/server/plugins';
import { HttpError } from '@marketplace/server/http';
import {
  Visitor,
  requirePermission,
  requireSignedIn,
} from '@marketplace/server/session';
import {
  MOST_PROFILES,
  ShippingProfile,
} from '@marketplace/selling/shipping/util';
import { MOST_RULES, PricingRule } from '@marketplace/selling/repricing/util';
import { ReturnDecision, decideReturn } from './decide-return';
import { keepStock } from './keep-stock';
import { parcelLabels } from './parcel-labels';
import { MANAGE_PRICES, PricingRules, pricesOfOthers } from './pricing-rules';
import { ShippingProfiles } from './shipping-profiles';
import { tellPriceDropped } from './tell-price-dropped';

const HOUR = 3_600_000;

interface Decide {
  readonly Params: { readonly id: string };
  readonly Body: ReturnDecision;
}

const decisionBody = {
  type: 'object',
  additionalProperties: false,
  required: ['kind', 'words'],
  properties: {
    kind: { enum: ['refund', 'partial-refund', 'replacement', 'decline'] },
    amount: { type: 'number', exclusiveMinimum: 0 },
    words: { type: 'string', minLength: 1, maxLength: 1000 },
    backInStock: {
      type: 'array',
      maxItems: 100,
      items: { type: 'string', maxLength: 100 },
    },
  },
} as const;

const number = { type: 'number', minimum: 0, maximum: 1_000_000 } as const;
const profilesBody = {
  type: 'array',
  maxItems: MOST_PROFILES,
  items: {
    type: 'object',
    additionalProperties: false,
    required: ['id', 'name', 'readyInDays', 'regions'],
    properties: {
      id: { type: 'string', minLength: 1, maxLength: 60 },
      name: { type: 'string', minLength: 1, maxLength: 60 },
      readyInDays: { type: 'integer', minimum: 0, maximum: 30 },
      freeFrom: number,
      regions: {
        type: 'array',
        maxItems: 10,
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['region', 'shipping', 'fromDays', 'toDays'],
          properties: {
            region: { type: 'string', maxLength: 30 },
            shipping: number,
            fromDays: number,
            toDays: number,
            amount: number,
          },
        },
      },
    },
  },
} as const;

const percent = { type: 'number', minimum: 0, maximum: 300 } as const;
const rulesBody = {
  type: 'array',
  maxItems: MOST_RULES,
  items: {
    type: 'object',
    additionalProperties: false,
    required: [
      'id',
      'name',
      'active',
      'goal',
      'percent',
      'floor',
      'ceiling',
      'ending',
    ],
    properties: {
      id: { type: 'string', minLength: 1, maxLength: 60 },
      name: { type: 'string', minLength: 1, maxLength: 60 },
      active: { type: 'boolean' },
      categoryId: { type: 'string', maxLength: 100 },
      goal: { enum: ['match', 'below', 'above', 'ages'] },
      percent,
      // Nobody loses everything because of a typing mistake.
      floor: { type: 'number', minimum: 10, maximum: 100 },
      ceiling: { type: 'number', minimum: 100, maximum: 300 },
      ending: { enum: ['any', 'whole', 'nine'] },
    },
  },
} as const;

/** What follows from a sale, for whoever sells. */
export const tradeRoutes: AreaPlugin = async (
  app,
  { marketOf, markets, listen },
) => {
  // One after the other: two orders at once must not count from the same number.
  let last = Promise.resolve();
  listen((change, market) => {
    if (change.kind !== 'order') return;
    last = last
      .then(() => keepStock(change, market))
      .catch((error: unknown) => app.log.error(error, 'counting what is left'));
    return last;
  });

  app.post<Decide>(
    '/returns/:id/decision',
    {
      onRequest: async ({ visitor }) =>
        requirePermission(visitor, 'selling.returns-received.manage'),
      schema: { body: decisionBody },
    },
    async (request) =>
      decideReturn(
        marketOf(request),
        request.params.id,
        request.body,
        request.visitor,
      ),
  );

  const shipping = {
    see: async ({ visitor }: { visitor: Visitor }) =>
      requirePermission(visitor, 'selling.shipping.view'),
    manage: async ({ visitor }: { visitor: Visitor }) =>
      requirePermission(visitor, 'selling.shipping.manage'),
  };
  app.get<{ Querystring: { orders?: string } }>(
    '/labels',
    {
      onRequest: shipping.manage,
      schema: {
        querystring: {
          type: 'object',
          properties: { orders: { type: 'string', maxLength: 5000 } },
        },
      },
    },
    async (request) =>
      parcelLabels(
        marketOf(request),
        sellerOf(request.visitor),
        request.query.orders?.split(',').filter(Boolean),
      ),
  );

  const profiles = new ShippingProfiles();
  app.get('/shipping-profiles', { onRequest: shipping.see }, async (request) =>
    profiles.of(marketOf(request), sellerOf(request.visitor)),
  );
  app.put<{ Body: readonly ShippingProfile[] }>(
    '/shipping-profiles',
    { onRequest: shipping.manage, schema: { body: profilesBody } },
    async (request) =>
      profiles.keep(marketOf(request), sellerOf(request.visitor), request.body),
  );

  listen(tellPriceDropped);
  const rules = new PricingRules();
  const clock = setInterval(() => {
    for (const market of markets())
      rules
        .applyAll(market)
        .catch((error: unknown) => app.log.error(error, 'changing prices'));
  }, HOUR);
  app.addHook('onClose', async () => clearInterval(clock));

  app.get(
    '/pricing-rules',
    {
      onRequest: async ({ visitor }) =>
        requirePermission(visitor, 'selling.repricing.view'),
    },
    async (request) => rules.of(marketOf(request), sellerOf(request.visitor)),
  );
  app.put<{ Body: readonly PricingRule[] }>(
    '/pricing-rules',
    {
      onRequest: async ({ visitor }) =>
        requirePermission(visitor, MANAGE_PRICES),
      schema: { body: rulesBody },
    },
    async (request) => {
      const { user } = requireSignedIn(request.visitor);
      const market = marketOf(request);
      rules.keep(market, sellerOf(request.visitor), {
        rules: request.body,
        personId: user.id,
      });
      // Whoever switches one on wants to see it work, and not in an hour.
      await rules.applyAll(market);
      return request.body;
    },
  );
  app.get(
    '/market-prices',
    {
      onRequest: async ({ visitor }) =>
        requirePermission(visitor, 'selling.repricing.view'),
    },
    async (request) => {
      const market = marketOf(request);
      const sellerId = sellerOf(request.visitor);
      const mine = await market.data.all('listing', {
        filters: { sellerId, status: 'live' },
      });
      return pricesOfOthers(market, mine as never, sellerId);
    },
  );
};

function sellerOf({ sellerId }: Visitor): string {
  if (!sellerId) throw new HttpError(403, 'Only shops have this');
  return sellerId;
}
