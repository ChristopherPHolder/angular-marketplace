import { Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import {
  Body,
  BodyLimit,
  Forbidden,
  KB,
  anyFields,
  openFields,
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
import {
  Access,
  CurrentVisitor,
  FromVisitor,
  whenSignedIn,
} from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';
import { FIRST_ROWS } from './first-rows';
import { CurrentPage, OnPage, pagesFor } from './settings-page';

/** What the server knows itself. Nobody can change it, whatever they may do. */
const WRITTEN_BY_THE_SERVER: Readonly<
  Record<string, (market: OpenMarket) => Effect.Effect<readonly object[]>>
> = {
  'operations/audit/audit-log': ({ audit }) => audit.lines,
  'operations/support-access/access-log': ({ audit }) => audit.looks,
  'operations/system/service-status': () => Effect.succeed([]),
  'operations/system/background-jobs': () => Effect.succeed([]),
};
/** People and pages together. What was saved longest ago goes first. */
const MOST = 2000;

const params = {
  ...inMarket,
  area: Schema.String,
  domain: Schema.String,
  page: Schema.String,
};

const SettingsApi = HttpApi.make('settings').add(
  HttpApiGroup.make('settings')
    .add(
      HttpApiEndpoint.get('read', '/:area/:domain/:page', {
        params,
        success: anyFields,
        error: refusals,
      }).annotate(
        Does,
        'The settings of one page, such as the reply templates of a shop or the queues of the help desk. `settings-pages.pages` has the addresses',
      ),
      HttpApiEndpoint.put('save', '/:area/:domain/:page', {
        params,
        payload: openFields,
        success: anyFields,
        error: refusals,
      })
        .annotate(
          Does,
          'Replaces the settings of one page. Read them first, and send all of them',
        )
        .annotate(BodyLimit, 64 * KB),
    )
    .prefix('/api/markets/:market/settings')
    .middleware(OnPage)
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const PagesApi = HttpApi.make('settings-pages').add(
  HttpApiGroup.make('settings-pages')
    .add(
      HttpApiEndpoint.get('pages', '/', {
        params: inMarket,
        success: Schema.Array(
          Schema.Struct({
            area: Schema.String,
            domain: Schema.String,
            pages: Schema.Array(Schema.String),
            mayChange: Schema.Boolean,
          }),
        ),
        error: refusals,
      })
        .annotate(Access, whenSignedIn)
        .annotate(
          Does,
          'The pages of the app the person can open, each with settings of its own for `settings.read` and `settings.save`',
        ),
    )
    .prefix('/api/markets/:market/settings')
    .middleware(InMarket)
    .middleware(FromVisitor),
);

const pages = HttpApiBuilder.group(PagesApi, 'settings-pages', (all) =>
  all.handle('pages', () => Effect.map(CurrentVisitor, pagesFor)),
);

const handlers = HttpApiBuilder.group(SettingsApi, 'settings', (all) =>
  Effect.map(KeptData, (kept) => {
    const saved = kept.records<Body>('settings');
    const oldestFirst = new Set(saved.entries().map(([key]) => key));
    return all
      .handle(
        'read',
        Effect.fnUntraced(function* () {
          const { key, path } = yield* CurrentPage;
          return saved.get(key) ?? (yield* startOf(path));
        }),
      )
      .handle(
        'save',
        Effect.fnUntraced(function* ({ payload }) {
          const { key, path, name, isForStaff } = yield* CurrentPage;
          if (Object.hasOwn(WRITTEN_BY_THE_SERVER, path)) {
            return yield* new Forbidden({ message: 'Nobody can change this' });
          }
          saved.delete(key);
          saved.set(key, payload);
          oldestFirst.delete(key);
          oldestFirst.add(key);
          const [oldest] = oldestFirst;
          if (oldestFirst.size > MOST) {
            oldestFirst.delete(oldest);
            saved.delete(oldest);
          }
          if (isForStaff) {
            const { audit } = yield* CurrentMarket;
            yield* audit.add(
              yield* CurrentVisitor,
              'Changed the settings',
              titleOf(name),
            );
          }
          return payload;
        }),
      );
  }),
);

/**
 * `/settings/:area/:domain/:page` of one market. Whose they are
 * depends on the page: everybody's who runs the market, a seller's, or one
 * person's. A list starts with its first rows, until somebody changes it.
 */
export const settingsRoutes = Layer.mergeAll(
  routesOf(PagesApi),
  routesOf(SettingsApi),
).pipe(Layer.provide([pages, handlers]), Layer.provide(OnPage.layer));

/** `reply-templates` → `Reply templates` */
const titleOf = (page: string) =>
  page.charAt(0).toUpperCase() + page.slice(1).replaceAll('-', ' ');

const startOf = Effect.fnUntraced(function* (page: string) {
  const first = FIRST_ROWS[page];
  if (!first) return {};
  const written = WRITTEN_BY_THE_SERVER[page]?.(yield* CurrentMarket);
  return { rows: [...(written ? yield* written : []), ...first] };
});
