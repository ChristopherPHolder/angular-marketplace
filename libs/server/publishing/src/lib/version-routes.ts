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
} from '@marketplace/server/http';
import {
  CurrentMarket,
  InMarket,
  OpenMarket,
  inMarket,
} from '@marketplace/server/open-market';
import {
  Access,
  FromVisitor,
  allowedTo,
  onlyWith,
  signedIn,
} from '@marketplace/server/session';
import {
  Draft as MarketDraft,
  SectionName,
  changesSchema,
  permissionToChange,
} from '@marketplace/server/versions';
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
const Draft = Schema.Struct({
  plan: maybe(Plan),
  revision: Schema.Int,
  published: Configuration,
  changes: answerOf<MarketDraft['changes']>(),
  changedAt: maybe(text),
  by: maybe(text),
  problems: Schema.Array(Schema.Struct({ section: text, text })),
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
      }),
      HttpApiEndpoint.post('save', '/draft', {
        params: inMarket,
        payload: Schema.Struct({ revision, changes: changesSchema }),
        success: Draft,
        error: refusals,
      }).annotate(BodyLimit, 512 * KB),
      HttpApiEndpoint.get('all', '/versions', {
        params: inMarket,
        query: listQuery,
        success: Schema.Array(Version),
        error: refusals,
      }),
      HttpApiEndpoint.post('publish', '/versions', {
        params: inMarket,
        payload: Schema.Struct({ revision, note }),
        success: Version.pipe(HttpApiSchema.status(201)),
        error: refusals,
      }).annotate(Access, toPublish),
      HttpApiEndpoint.get('one', '/versions/:number', {
        params: numbered,
        success: Configuration,
        error: refusals,
      }),
      HttpApiEndpoint.post('restore', '/versions/:number/restore', {
        params: numbered,
        payload: Schema.Struct({ revision }),
        success: Draft,
        error: refusals,
      }).annotate(Access, toPublish),
      HttpApiEndpoint.put('plan', '/plan', {
        params: inMarket,
        payload: Schema.Struct({ revision, at: moment, note }),
        success: Plan,
        error: refusals,
      }).annotate(Access, toPublish),
      HttpApiEndpoint.delete('cancel', '/plan', {
        params: inMarket,
        success: HttpApiSchema.NoContent,
        error: refusals,
      }).annotate(Access, toPublish),
      HttpApiEndpoint.post('open', '/opening', {
        params: inMarket,
        payload: Schema.Struct({ revision }),
        success: Draft,
        error: refusals,
      }).annotate(Access, toOpen),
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
        const market = yield* CurrentMarket;
        for (const section of Object.keys(changes)) {
          yield* allowedTo(permissionToChange(section as SectionName));
        }
        const { user } = yield* signedIn;
        yield* market.versions.save(revision, changes, user.name);
        return yield* draftOf(market);
      }),
    )
    .handle('all', () =>
      Effect.flatMap(CurrentMarket, ({ versions }) => versions.versions),
    )
    .handle(
      'publish',
      Effect.fnUntraced(function* ({ payload: { revision, note } }) {
        const { versions } = yield* CurrentMarket;
        const { user } = yield* signedIn;
        const published = yield* versions.publish(revision, note, user.name);
        yield* writeDown(`Published version ${published.number}`);
        return published;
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
        yield* writeDown(`Planned a version for ${planned.at}`);
        return planned;
      }),
    )
    .handle(
      'cancel',
      Effect.fnUntraced(function* () {
        const { versions } = yield* CurrentMarket;
        yield* versions.cancelPlan;
        yield* writeDown('Cancelled the planned version');
      }),
    )
    .handle(
      'open',
      Effect.fnUntraced(function* ({ payload: { revision } }) {
        const market = yield* CurrentMarket;
        const { user } = yield* signedIn;
        // What was set up is what people find: nothing of it stays a draft.
        const { changes } = yield* market.versions.draft;
        if (Object.keys(changes).length) {
          yield* market.versions.publish(revision, OPENING_NOTE, user.name);
        }
        if (!(yield* market.isOpen)) {
          yield* market.open;
          yield* writeDown('Opened the market');
        }
        return yield* draftOf(market);
      }),
    ),
);

const OPENING_NOTE = 'As it opened';

/**
 * `/draft`, `/versions` and `/opening` of one market: what the studio changes,
 * when others see it, and from when on anybody but its staff sees it at all.
 */
export const versionRoutes = HttpApiBuilder.layer(VersionsApi).pipe(
  Layer.provide(handlers),
  Layer.provide(InStudio.layer),
);

const draftOf = Effect.fnUntraced(function* ({ versions, isOpen }: OpenMarket) {
  return {
    ...(yield* versions.draft),
    plan: yield* versions.plan,
    published: yield* versions.published,
    isOpen: yield* isOpen,
  };
});

/** For whoever looks up later who did it. */
const writeDown = Effect.fnUntraced(function* (did: string) {
  const { audit, configuration } = yield* CurrentMarket;
  const { name } = yield* configuration;
  yield* audit.add(yield* signedIn, did, name);
});
