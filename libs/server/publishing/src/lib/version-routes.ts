import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  BodyLimit,
  KB,
  answerOf,
  listQuery,
  maybe,
  moment,
  refusals,
  textUpTo,
  Does,
  routesOf,
} from '@marketplace/server/http';
import {
  CurrentMarket,
  InMarket,
  inMarket,
} from '@marketplace/server/open-market';
import {
  Access,
  FromVisitor,
  onlyWith,
  signedIn,
} from '@marketplace/server/session';
import {
  Draft as MarketDraft,
  changesSchema,
} from '@marketplace/server/versions';
import {
  changeDraft,
  checkChanges,
  draftOf,
  openUp,
  publishDraft,
  writeDown,
} from './drafts';
import { InStudio } from './in-studio';

const toPublish = onlyWith('studio.publishing.manage');
const toOpen = onlyWith('studio.markets.manage');

const text = Schema.String;
const revision = Schema.Int.check(Schema.isGreaterThanOrEqualTo(1));
const note = Schema.optionalKey(textUpTo(500));
const numbered = {
  ...inMarket,
  number: Schema.FiniteFromString.check(Schema.isInt()),
};

const Version = Schema.Struct({
  number: Schema.Int,
  publishedAt: text,
  by: maybe(text),
  note: maybe(text),
  sections: Schema.Array(text),
});
const Plan = Schema.Struct({
  at: text,
  by: text,
  note: maybe(text),
  sections: Schema.Array(text),
});
const Configuration = answerOf<MarketConfiguration>();
const Problems = Schema.Array(Schema.Struct({ section: text, text }));
const Draft = Schema.Struct({
  plan: maybe(Plan),
  revision: Schema.Int,
  published: Configuration,
  changes: answerOf<MarketDraft['changes']>(),
  changedAt: maybe(text),
  by: maybe(text),
  problems: Problems,
  /** Without it, only the people who run markets see any of this. */
  isOpen: Schema.Boolean,
});

const VersionsApi = HttpApi.make('versions').add(
  HttpApiGroup.make('versions')
    .add(
      HttpApiEndpoint.get('draft', '/draft', {
        params: inMarket,
        success: Draft,
        error: refusals,
      }).annotate(
        Does,
        'The whole draft of a market. The tool `get_market` reads single sections',
      ),
      HttpApiEndpoint.post('save', '/draft', {
        params: inMarket,
        payload: Schema.Struct({ revision, changes: changesSchema }),
        success: Draft,
        error: refusals,
      })
        .annotate(
          Does,
          'Saves changes to the draft. The tool `change_market` does the same and says more',
        )
        .annotate(BodyLimit, 512 * KB),
      HttpApiEndpoint.post('check', '/draft/check', {
        params: inMarket,
        payload: Schema.Struct({ changes: Schema.Json }),
        success: Schema.Struct({
          changes: answerOf<MarketDraft['changes']>(),
          problems: Problems,
        }),
        error: refusals,
      })
        .annotate(Does, 'Looks at changes without saving them')
        .annotate(BodyLimit, 512 * KB),
      HttpApiEndpoint.get('all', '/versions', {
        params: inMarket,
        query: listQuery,
        success: Schema.Array(Version),
        error: refusals,
      }).annotate(
        Does,
        'The versions of a market: who published what, and when',
      ),
      HttpApiEndpoint.post('publish', '/versions', {
        params: inMarket,
        payload: Schema.Struct({ revision, note }),
        success: Version.pipe(HttpApiSchema.status(201)),
        error: refusals,
      })
        .annotate(
          Does,
          'Publishes the draft. The tool `publish_market` does the same and says more',
        )
        .annotate(Access, toPublish),
      HttpApiEndpoint.get('one', '/versions/:number', {
        params: numbered,
        success: Configuration,
        error: refusals,
      }).annotate(Does, 'A market the way one of its versions had it'),
      HttpApiEndpoint.post('restore', '/versions/:number/restore', {
        params: numbered,
        payload: Schema.Struct({ revision }),
        success: Draft,
        error: refusals,
      })
        .annotate(
          Does,
          'Puts an older version into the draft. Nobody else sees it before it is published',
        )
        .annotate(Access, toPublish),
      HttpApiEndpoint.put('plan', '/plan', {
        params: inMarket,
        payload: Schema.Struct({ revision, at: moment, note }),
        success: Plan,
        error: refusals,
      })
        .annotate(Does, 'Publishes the draft by itself at a moment to come')
        .annotate(Access, toPublish),
      HttpApiEndpoint.delete('cancel', '/plan', {
        params: inMarket,
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(Does, 'Takes that back')
        .annotate(Access, toPublish),
      HttpApiEndpoint.post('open', '/opening', {
        params: inMarket,
        payload: Schema.Struct({ revision }),
        success: Draft,
        error: refusals,
      })
        .annotate(
          Does,
          'Opens a market that is still closed. The tool `publish_market` does the same and says more',
        )
        .annotate(Access, toOpen),
    )
    .prefix('/api/markets/:market')
    .middleware(InStudio)
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const handlers = HttpApiBuilder.group(VersionsApi, 'versions', (all) =>
  all
    .handle('draft', () => Effect.flatMap(CurrentMarket, draftOf))
    .handle(
      'save',
      Effect.fnUntraced(function* ({ payload: { revision, changes } }) {
        return yield* changeDraft(yield* CurrentMarket, revision, changes);
      }),
    )
    .handle('check', ({ payload: { changes } }) =>
      Effect.flatMap(CurrentMarket, (market) => checkChanges(market, changes)),
    )
    .handle('all', () =>
      Effect.flatMap(CurrentMarket, ({ versions }) => versions.versions),
    )
    .handle(
      'publish',
      Effect.fnUntraced(function* ({ payload: { revision, note } }) {
        return yield* publishDraft(yield* CurrentMarket, revision, note);
      }),
    )
    .handle('one', ({ params }) =>
      Effect.flatMap(CurrentMarket, ({ versions }) =>
        versions.configurationOf(params.number),
      ),
    )
    .handle(
      'restore',
      Effect.fnUntraced(function* ({ params, payload: { revision } }) {
        const market = yield* CurrentMarket;
        const { user } = yield* signedIn;
        yield* market.versions.restore(revision, params.number, user.name);
        return yield* draftOf(market);
      }),
    )
    .handle(
      'plan',
      Effect.fnUntraced(function* ({ payload: { revision, at, note } }) {
        const { versions } = yield* CurrentMarket;
        const { user } = yield* signedIn;
        const planned = yield* versions.schedule(revision, at, note, user.name);
        yield* writeDownHere(`Planned a version for ${planned.at}`);
        return planned;
      }),
    )
    .handle(
      'cancel',
      Effect.fnUntraced(function* () {
        const { versions } = yield* CurrentMarket;
        yield* versions.cancelPlan;
        yield* writeDownHere('Cancelled the planned version');
      }),
    )
    .handle(
      'open',
      Effect.fnUntraced(function* ({ payload: { revision } }) {
        return yield* openUp(yield* CurrentMarket, revision);
      }),
    ),
);

/**
 * `/draft`, `/versions` and `/opening` of one market: what the studio changes,
 * when others see it, and from when on anybody but its staff sees it at all.
 */
export const versionRoutes = routesOf(VersionsApi).pipe(
  Layer.provide(handlers),
  Layer.provide(InStudio.layer),
);

/** For whoever looks up later who did it. */
const writeDownHere = (did: string) =>
  Effect.flatMap(CurrentMarket, (market) => writeDown(market, did));
