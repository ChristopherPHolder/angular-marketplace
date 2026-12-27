import { Effect, Layer, Schema, Semaphore } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import {
  Conflict,
  Unreadable,
  answerOf,
  refusals,
} from '@marketplace/server/http';
import { presets as allPresets } from '@marketplace/server/markets';
import {
  Markets,
  OpenMarket,
  SEES_UNOPENED,
} from '@marketplace/server/open-market';
import { Access, FromVisitor, onlyWith } from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';
import { NewMarket, defineMarket } from './define-market';
import { forEverybody, kept } from './for-everybody';
import { Summary, summarize } from './summarize';

const presets = Object.values(allPresets);

/** A browser asks again: whoever just opened a market wants to see it. */
const PUBLIC = 'public, max-age=0, s-maxage=60';

const MarketListApi = HttpApi.make('market-list').add(
  HttpApiGroup.make('markets')
    .add(
      HttpApiEndpoint.get('all', '/markets', {
        success: forEverybody(Schema.Array(Summary)),
        error: refusals,
      }),
      HttpApiEndpoint.post('start', '/markets', {
        payload: NewMarket,
        success: Summary.pipe(HttpApiSchema.status(201)),
        error: refusals,
      }).annotate(Access, onlyWith('studio.markets.manage')),
      HttpApiEndpoint.get('unopened', '/unopened-markets', {
        success: Schema.Array(Summary),
        error: refusals,
      }).annotate(Access, onlyWith(SEES_UNOPENED)),
      HttpApiEndpoint.get('presets', '/presets', {
        success: Schema.Array(
          Schema.Struct({
            name: Schema.String,
            about: Schema.String,
            configuration: answerOf<ConfigurationLayer>(),
          }),
        ),
        error: refusals,
      }).annotate(
        Access,
        onlyWith('studio.presets.view', 'studio.markets.view'),
      ),
    )
    .prefix('/api')
    .middleware(FromVisitor),
);

/** What was asked for, and whether it waits for somebody to open it. */
interface SavedMarket extends NewMarket {
  /** Missing for those from before a market could wait. */
  readonly startsClosed?: boolean;
}

/**
 * A market that starts from a preset and does business like one that runs, or
 * nothing when one of the two isn't there.
 */
const runNewMarket = Effect.fnUntraced(function* (wanted: SavedMarket) {
  const markets = yield* Markets;
  const like = yield* markets.find(wanted.like);
  const preset = presets.find(({ name }) => name === wanted.preset);
  if (!like || !preset) return undefined;
  const { definition } = like;
  const configuration = yield* like.configuration;
  return yield* markets.open({
    ...defineMarket(wanted, preset, { definition, configuration }),
    startsClosed: wanted.startsClosed,
  });
});

/** Those that are open, or those that wait for it. */
const marketsThat = Effect.fnUntraced(function* (
  all: readonly OpenMarket[],
  areOpen: boolean,
) {
  const found = yield* Effect.filter(all, (market) =>
    Effect.map(market.isOpen, (isOpen) => isOpen === areOpen),
  );
  return yield* Effect.forEach(found, summarize);
});

const handlers = HttpApiBuilder.group(
  MarketListApi,
  'markets',
  Effect.fnUntraced(function* (all) {
    const markets = yield* Markets;
    const saved = (yield* KeptData).records<SavedMarket>('markets');
    const run = (wanted: SavedMarket) =>
      Effect.provideService(runNewMarket(wanted), Markets, markets);
    // Two people could want the same address at the same time.
    const oneAtATime = yield* Semaphore.make(1);

    // In the order they were made: one may be like an earlier one.
    for (const [address, wanted] of saved.entries()) {
      if (!(yield* markets.find(address))) yield* run(wanted);
    }

    return all
      .handle(
        'all',
        Effect.fnUntraced(function* () {
          return kept(PUBLIC, yield* marketsThat(yield* markets.all, true));
        }),
      )
      .handle('unopened', () =>
        Effect.flatMap(markets.all, (all) => marketsThat(all, false)),
      )
      .handle(
        'start',
        Effect.fnUntraced(function* ({ payload }) {
          if (yield* markets.find(payload.market)) {
            return yield* new Conflict({
              message: 'There is a market at this address already',
            });
          }
          const wanted = { ...payload, startsClosed: true };
          const market = yield* run(wanted);
          if (!market) {
            return yield* new Unreadable({
              message: 'Nothing to start this market from',
            });
          }
          saved.set(payload.market, wanted);
          return yield* summarize(market);
        }, oneAtATime.withPermits(1)),
      )
      .handle('presets', () => Effect.succeed(presets));
  }),
);

/**
 * `/markets`, `/unopened-markets` and `/presets`: every market of this server,
 * those that somebody is still setting up, and what new ones start from. A new
 * one is only for its staff until they open it. The markets somebody made here
 * are running again before the first request.
 */
export const marketListRoutes = HttpApiBuilder.layer(MarketListApi).pipe(
  Layer.provide(handlers),
);
