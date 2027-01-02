import { Effect, Layer, Schema, Semaphore } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import {
  Forbidden,
  answerOf,
  item,
  numberBetween,
  oneOf,
  refusals,
  textUpTo,
  wholeBetween,
  Does,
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
  CurrentVisitor,
  FromVisitor,
  onlyWith,
  signedIn,
} from '@marketplace/server/session';
import {
  LabelsAnswer,
  MOST_PROFILES,
  ShippingProfile,
} from '@marketplace/selling/shipping/util';
import { MOST_RULES, MarketPrices } from '@marketplace/selling/repricing/util';
import { ReturnDecision, decideReturn } from './decide-return';
import { parcelLabels } from './parcel-labels';
import {
  MANAGE_PRICES,
  PricingRules,
  liveListings,
  pricesOfOthers,
} from './pricing-rules';
import { FIRST_PROFILES } from './shipping-profiles';

const number = numberBetween(0, 1_000_000);
const name = textUpTo(60, 1);

const profiles = Schema.Array(
  Schema.Struct({
    id: name,
    name,
    readyInDays: wholeBetween(0, 30),
    freeFrom: Schema.optionalKey(number),
    regions: Schema.Array(
      Schema.Struct({
        region: textUpTo(30),
        shipping: number,
        fromDays: number,
        toDays: number,
        amount: Schema.optionalKey(number),
      }),
    ).check(Schema.isMaxLength(10)),
  }),
).check(Schema.isMaxLength(MOST_PROFILES));

const pricingRules = Schema.Array(
  Schema.Struct({
    id: name,
    name,
    active: Schema.Boolean,
    categoryId: Schema.optionalKey(textUpTo(100)),
    goal: oneOf(['match', 'below', 'above', 'ages']),
    percent: numberBetween(0, 300),
    // Nobody loses everything because of a typing mistake.
    floor: numberBetween(10, 100),
    ceiling: numberBetween(100, 300),
    ending: oneOf(['any', 'whole', 'nine']),
  }),
).check(Schema.isMaxLength(MOST_RULES));

const seeShipping = onlyWith('selling.shipping.view');
const manageShipping = onlyWith('selling.shipping.manage');
const seePrices = onlyWith('selling.repricing.view');

const TradeApi = HttpApi.make('trade').add(
  HttpApiGroup.make('trade')
    .add(
      HttpApiEndpoint.post('decide', '/returns/:id/decision', {
        params: { ...inMarket, id: Schema.String },
        payload: ReturnDecision,
        success: item,
        error: refusals,
      })
        .annotate(Does, 'Accepts or refuses something a buyer sends back')
        .annotate(Access, onlyWith('selling.returns-received.manage')),
      HttpApiEndpoint.get('labels', '/labels', {
        params: inMarket,
        query: { orders: Schema.optionalKey(textUpTo(5000)) },
        success: answerOf<LabelsAnswer>(),
        error: refusals,
      })
        .annotate(Does, 'The labels to send orders with')
        .annotate(Access, manageShipping),
      HttpApiEndpoint.get('profiles', '/shipping-profiles', {
        params: inMarket,
        success: profiles,
        error: refusals,
      })
        .annotate(
          Does,
          'The shipping profiles of the shop: where it sends to, how and for how much',
        )
        .annotate(Access, seeShipping),
      HttpApiEndpoint.put('keepProfiles', '/shipping-profiles', {
        params: inMarket,
        payload: profiles,
        success: profiles,
        error: refusals,
      })
        .annotate(Does, 'Replaces the shipping profiles of the shop')
        .annotate(Access, manageShipping),
      HttpApiEndpoint.get('rules', '/pricing-rules', {
        params: inMarket,
        success: pricingRules,
        error: refusals,
      })
        .annotate(
          Does,
          'The rules that change the prices of the shop by themselves',
        )
        .annotate(Access, seePrices),
      HttpApiEndpoint.put('keepRules', '/pricing-rules', {
        params: inMarket,
        payload: pricingRules,
        success: pricingRules,
        error: refusals,
      })
        .annotate(Does, 'Replaces these rules')
        .annotate(Access, onlyWith(MANAGE_PRICES)),
      HttpApiEndpoint.get('marketPrices', '/market-prices', {
        params: inMarket,
        success: answerOf<MarketPrices>(),
        error: refusals,
      })
        .annotate(Does, 'What others ask for what the shop sells')
        .annotate(Access, seePrices),
    )
    .prefix(areaPath('selling'))
    .middleware(InAreaMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  TradeApi,
  'trade',
  Effect.fnUntraced(function* (all) {
    const rules = yield* PricingRules;
    const profilesIn = yield* keptForEachMarket<readonly ShippingProfile[]>(
      'selling/shipping-profiles',
    );
    // Whoever presses twice must not send the money twice.
    const oneAtATime = yield* Semaphore.make(1);
    return all
      .handle(
        'decide',
        Effect.fnUntraced(function* ({ params, payload }) {
          const market = yield* CurrentAreaMarket;
          const visitor = yield* CurrentVisitor;
          return yield* decideReturn(market, params.id, payload, visitor);
        }, oneAtATime.withPermit),
      )
      .handle(
        'labels',
        Effect.fnUntraced(function* ({ query }) {
          return yield* parcelLabels(
            yield* CurrentAreaMarket,
            yield* ownShop,
            query.orders?.split(',').filter(Boolean),
          );
        }),
      )
      .handle(
        'profiles',
        Effect.fnUntraced(function* () {
          const shop = yield* ownShop;
          const kept = yield* profilesIn(yield* CurrentAreaMarket);
          return kept.get(shop) ?? FIRST_PROFILES;
        }),
      )
      .handle(
        'keepProfiles',
        Effect.fnUntraced(function* ({ payload }) {
          const shop = yield* ownShop;
          const kept = yield* profilesIn(yield* CurrentAreaMarket);
          kept.set(shop, payload);
          return payload;
        }),
      )
      .handle(
        'rules',
        Effect.fnUntraced(function* () {
          return yield* rules.of(yield* CurrentAreaMarket, yield* ownShop);
        }),
      )
      .handle(
        'keepRules',
        Effect.fnUntraced(function* ({ payload }) {
          const { user } = yield* signedIn;
          const market = yield* CurrentAreaMarket;
          yield* rules.keep(market, yield* ownShop, {
            rules: payload,
            personId: user.id,
          });
          // Whoever switches one on wants to see it work, and not in an hour.
          yield* rules.applyAll(market);
          return payload;
        }),
      )
      .handle(
        'marketPrices',
        Effect.fnUntraced(function* () {
          const market = yield* CurrentAreaMarket;
          const sellerId = yield* ownShop;
          return yield* pricesOfOthers(
            market,
            yield* liveListings(market, sellerId),
            sellerId,
          );
        }),
      );
  }),
);

/** What follows from a sale, for whoever sells. */
export const tradeRoutes = routesOf(TradeApi).pipe(Layer.provide(handlers));

const ownShop = Effect.gen(function* () {
  const { sellerId } = yield* CurrentVisitor;
  if (sellerId) return sellerId;
  return yield* new Forbidden({ message: 'Only shops have this' });
});
