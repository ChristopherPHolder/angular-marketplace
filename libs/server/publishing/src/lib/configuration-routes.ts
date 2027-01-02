import { DateTime, Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { runningTests } from '@marketplace/core/experiments/util';
import {
  answerOf,
  maybe,
  refusals,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentMarket,
  InMarket,
  OpenMarket,
  inMarket,
} from '@marketplace/server/open-market';
import { FromVisitor } from '@marketplace/server/session';
import { translate } from '@marketplace/server/texts';
import { forEverybody, kept } from './for-everybody';

/**
 * The same for everybody, so a proxy may keep it for a moment. A browser asks
 * again: whoever just published something wants to see it.
 */
const PUBLIC = 'public, max-age=0, s-maxage=60, stale-while-revalidate=600';
/** A market that isn't open is only for its staff, so nobody keeps it for others. */
const FOR_STAFF = 'private, no-store';
const cacheOf = ({ isOpen }: OpenMarket) =>
  Effect.map(isOpen, (open) => (open ? PUBLIC : FOR_STAFF));

const text = Schema.String;
const values = Schema.Record(Schema.String, text);
/** Whatever a market says about this. */
const all = <Name extends keyof MarketConfiguration>() =>
  answerOf<Extract<MarketConfiguration[Name], object>>();

/** Everything a browser gets to know about a market. Never where its data comes from. */
const Configuration = Schema.Struct({
  market: text,
  name: text,
  language: text,
  currency: text,
  theme: values,
  texts: values,
  modules: Schema.Array(text),
  rules: maybe(all<'rules'>()),
  catalog: all<'catalog'>(),
  things: maybe(all<'things'>()),
  navigation: all<'navigation'>(),
  frame: text,
  frameOptions: all<'frameOptions'>(),
  pages: all<'pages'>(),
  interactions: values,
  notifications: all<'notifications'>(),
  experiments: values,
  consent: maybe(all<'consent'>()),
  selling: maybe(all<'selling'>()),
  legal: maybe(all<'legal'>()),
  addresses: maybe(all<'addresses'>()),
  identity: maybe(all<'identity'>()),
  rendering: maybe(all<'rendering'>()),
  tests: all<'tests'>(),
});

const ConfigurationApi = HttpApi.make('configuration').add(
  HttpApiGroup.make('configuration')
    .add(
      HttpApiEndpoint.get('configuration', '/configuration', {
        params: inMarket,
        success: forEverybody(Configuration),
        error: refusals,
      }).annotate(Does, 'How a market is set up, as visitors see it'),
      HttpApiEndpoint.get('texts', '/texts/:language', {
        params: { ...inMarket, language: text },
        success: forEverybody(Schema.Struct({ language: text, texts: values })),
        error: refusals,
      }).annotate(Does, 'The words of a market in one language'),
    )
    .prefix('/api/markets/:market')
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(
  ConfigurationApi,
  'configuration',
  (all) =>
    all
      .handle(
        'configuration',
        Effect.fnUntraced(function* () {
          const market = yield* CurrentMarket;
          const configuration = yield* market.configuration;
          // With every text of its language. A page drawn with them carries on only what it shows.
          const { texts } = yield* translate(market, configuration.language);
          const today = DateTime.formatIsoDateUtc(yield* DateTime.now);
          const tests = runningTests(configuration.tests, today);
          // Search and groups of people stay here: the server is who uses them.
          const cache = yield* cacheOf(market);
          return kept(cache, { ...configuration, texts, tests });
        }),
      )
      .handle(
        'texts',
        Effect.fnUntraced(function* ({ params }) {
          const market = yield* CurrentMarket;
          const cache = yield* cacheOf(market);
          return kept(cache, yield* translate(market, params.language));
        }),
      ),
);

/** `/configuration` and `/texts/:language` of one market: what every visitor's app starts with. */
export const configurationRoutes = routesOf(ConfigurationApi).pipe(
  Layer.provide(handlers),
);
