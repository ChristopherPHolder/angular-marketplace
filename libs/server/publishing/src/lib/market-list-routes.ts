import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { answerOf, refusals, Does, routesOf } from '@marketplace/server/http';
import { Markets, SEES_UNOPENED } from '@marketplace/server/open-market';
import { Access, FromVisitor, onlyWith } from '@marketplace/server/session';
import { NewMarket } from './define-market';
import { marketsThat } from './drafts';
import { forEverybody, kept } from './for-everybody';
import { NewMarkets, presets } from './new-markets';
import { Summary, summarize } from './summarize';

/** A browser asks again: whoever just opened a market wants to see it. */
const PUBLIC = 'public, max-age=0, s-maxage=60';

const MarketListApi = HttpApi.make('market-list').add(
  HttpApiGroup.make('markets')
    .add(
      HttpApiEndpoint.get('all', '/markets', {
        success: forEverybody(Schema.Array(Summary)),
        error: refusals,
      }).annotate(Does, 'The open markets'),
      HttpApiEndpoint.post('start', '/markets', {
        payload: NewMarket,
        success: Summary.pipe(HttpApiSchema.status(201)),
        error: refusals,
      })
        .annotate(
          Does,
          'Starts a new market. The tool `create_market` does the same and says more',
        )
        .annotate(Access, onlyWith('studio.markets.manage')),
      HttpApiEndpoint.get('unopened', '/unopened-markets', {
        success: Schema.Array(Summary),
        error: refusals,
      })
        .annotate(Does, 'The markets that somebody is still setting up')
        .annotate(Access, onlyWith(SEES_UNOPENED)),
      HttpApiEndpoint.get('presets', '/presets', {
        success: Schema.Array(
          Schema.Struct({
            name: Schema.String,
            about: Schema.String,
            configuration: answerOf<ConfigurationLayer>(),
          }),
        ),
        error: refusals,
      })
        .annotate(
          Does,
          'The looks a new market can start from, with all they decide',
        )
        .annotate(
          Access,
          onlyWith('studio.presets.view', 'studio.markets.view'),
        ),
    )
    .prefix('/api')
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  MarketListApi,
  'markets',
  Effect.fnUntraced(function* (all) {
    const markets = yield* Markets;
    const made = yield* NewMarkets;
    const summarized = Effect.fnUntraced(function* (areOpen: boolean) {
      const found = yield* marketsThat(yield* markets.all, areOpen);
      return yield* Effect.forEach(found, summarize);
    });

    return all
      .handle('all', () =>
        Effect.map(summarized(true), (open) => kept(PUBLIC, open)),
      )
      .handle('unopened', () => summarized(false))
      .handle('start', ({ payload }) =>
        Effect.flatMap(made.start(payload), summarize),
      )
      .handle('presets', () => Effect.succeed(presets));
  }),
);

/**
 * `/markets`, `/unopened-markets` and `/presets`: every market of this server,
 * those that somebody is still setting up, and what new ones start from.
 */
export const marketListRoutes = routesOf(MarketListApi).pipe(
  Layer.provide(handlers),
  Layer.provide(NewMarkets.layer),
);
