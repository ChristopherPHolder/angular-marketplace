import { Context, Effect, Layer, Schema } from 'effect';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from 'effect/http-api';
import {
  ConfigurationLayer,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import {
  Body,
  Item,
  NotFound,
  item as anyItem,
  openFields,
  refusals,
} from '@marketplace/server/http';
import {
  AreaMarket,
  AreaMarkets,
  AreaPlugin,
  CheckWish,
  CurrentAreaMarket,
  InAreaMarket,
  MarketChange,
  MarketChanges,
  MarketCompanies,
  MarketWish,
  WishChecks,
  areaPath,
  inMarket,
} from '@marketplace/server/plugins';
import {
  CurrentVisitor,
  FromVisitor,
  Person,
  SESSION_COOKIE,
  Sessions,
  toSessionUser,
} from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';
import { Client, serve } from '@marketplace/server/http/testing';
import { Name, createAccounts, people } from './people';

export interface PluginServerOptions {
  /** What the market has, by kind: `{ order: [sneakers] }`. */
  readonly items?: Readonly<Record<string, readonly { readonly id: string }[]>>;
  readonly configuration?: ConfigurationLayer;
  /** Who keeps a kind of thing and can do more with it: `{ ticket: desk }`. */
  readonly services?: Readonly<Record<string, unknown>>;
  /** New companies, and who works for them. */
  readonly companies?: MarketCompanies;
}

type Hear = Parameters<MarketChanges['Service']['listen']>[0];

/** More changes in a row than this go round in circles. */
const ChangesInARow = Context.Reference<number>('testing/ChangesInARow', {
  defaultValue: () => 0,
});

/**
 * One area's plugin on a small server, with the same sessions, checks and
 * errors as the real one. Addresses start where the plugin's own do. Whoever
 * hears about a change is done before the answer comes, so a test can look.
 */
export async function createPluginServer(
  { area, layer }: AreaPlugin,
  {
    items = {},
    configuration = {},
    services = {},
    companies,
  }: PluginServerOptions = {},
) {
  const told: { to: string; topic: string }[] = [];
  const signedOut: { who: string; of: string }[] = [];
  const listeners = new Set<Hear>();
  const checks: { kind: string; check: CheckWish }[] = [];
  const audited: { who?: string; did: string; toWhat: string }[] = [];
  const settings = mergeConfiguration(
    { market: 'sneakers', name: 'Sneakers' },
    configuration,
  );
  const tellListeners = Effect.fnUntraced(function* (change: MarketChange) {
    const inARow = yield* ChangesInARow;
    if (inARow >= 10) return;
    for (const hear of listeners) {
      yield* hear(change, market).pipe(
        Effect.ignoreCause,
        Effect.provideService(ChangesInARow, inARow + 1),
      );
    }
  });
  const market: AreaMarket = {
    name: settings.market,
    configuration: Effect.succeed(settings),
    isOpen: Effect.succeed(true),
    data: {
      ...itemsOf(items, services, tellListeners),
      ask: (kind, changes, by) =>
        Effect.map(ask({ kind, changes, by }), (asked) => asked ?? {}),
    },
    people: {
      companies,
      find: (id) =>
        Effect.map(
          createAccounts().find?.(id) ?? Effect.undefined,
          (person: Person | undefined) =>
            person && { ...toSessionUser(person), sellerId: person.sellerId },
        ),
      tell: (to, { topic }) => Effect.sync(() => void told.push({ to, topic })),
      signOut: (who, of) => Effect.sync(() => void signedOut.push({ who, of })),
    },
    audit: {
      add: ({ user }, did, toWhat) =>
        Effect.sync(() => void audited.push({ who: user?.name, did, toWhat })),
    },
  };
  const ask = (wish: MarketWish) =>
    Effect.reduce(
      checks.filter(({ kind }) => kind === wish.kind),
      () => wish.changes ?? {},
      (changes, { check }) =>
        Effect.map(
          check({ ...wish, changes }, market),
          (instead) => instead ?? changes,
        ),
    );
  const server = await serve(
    Layer.mergeAll(layer, pages(area, ask)),
    Layer.mergeAll(
      FromVisitor.layer,
      InAreaMarket.layer,
      Layer.succeed(MarketChanges, {
        listen: (hear) => Effect.sync(() => void listeners.add(hear)),
      }),
      Layer.succeed(WishChecks, {
        add: (kind, check) =>
          Effect.sync(() => void checks.push({ kind, check })),
      }),
    ).pipe(
      Layer.provideMerge(
        Layer.mergeAll(
          Sessions.layer(),
          Layer.succeed(AreaMarkets, {
            all: Effect.succeed([market]),
            named: (name) =>
              name === market.name ? Effect.succeed(market) : new NotFound(),
          }),
        ),
      ),
      Layer.provideMerge(KeptData.layerMemory),
    ),
  );

  const visitor = () =>
    new Client(server, {}, areaPath(area).replace(':market', settings.market));
  const open = (
    name: Name,
    permissions: readonly string[],
    isConfirmed = false,
  ) => {
    const client = visitor();
    const person: Person = people[name];
    const token = server.runSync(
      Effect.gen(function* () {
        const sessions = yield* Sessions;
        const { session, token } = yield* sessions.open(
          {
            ...person,
            permissions: [...(person.permissions ?? []), ...permissions],
          },
          settings.market,
        );
        if (isConfirmed) yield* sessions.confirm(session, session.until);
        return token;
      }),
    );
    client.cookies[SESSION_COOKIE] = token;
    // The server only compares it with what the page sends back.
    client.cookies['XSRF-TOKEN'] = 'token';
    return client;
  };
  return {
    visitor,
    /** As one of the `people`, and with more permissions if a test needs them. */
    signedIn: (name: Name, ...permissions: readonly string[]) =>
      open(name, permissions),
    /** The same, a moment after they said once more that it is them. */
    confirmed: (name: Name, ...permissions: readonly string[]) =>
      open(name, permissions, true),
    /** What staff did, as the audit log has it. */
    audited,
    /** Who got which notification. */
    told,
    /** Who had to come in again, and to which shop. */
    signedOut,
    /** What the market has now. */
    data: market.data,
    /** Does something with it. */
    run: server.run,
  };
}

const { kind, id } = { kind: Schema.String, id: Schema.String };

/**
 * What a page writes: `put('/pages/article/demo:1', { title: 'Hello' })`. Only the
 * plugin itself is asked. Who may touch a kind at all is up to the real server.
 */
const pages = (
  area: string,
  ask: (wish: MarketWish) => ReturnType<CheckWish>,
) => {
  const PagesApi = HttpApi.make('pages').add(
    HttpApiGroup.make('pages')
      .add(
        HttpApiEndpoint.post('create', '/:kind', {
          params: { ...inMarket, kind },
          payload: openFields,
          success: anyItem,
          error: refusals,
        }),
        HttpApiEndpoint.put('change', '/:kind/:id', {
          params: { ...inMarket, kind, id },
          payload: openFields,
          success: anyItem,
          error: refusals,
        }),
      )
      .prefix(`${areaPath(area)}/pages`)
      .middleware(InAreaMarket)
      .middleware(FromVisitor),
  );
  const handlers = HttpApiBuilder.group(PagesApi, 'pages', (all) =>
    all
      .handle(
        'create',
        Effect.fnUntraced(function* ({ params, payload }) {
          const by = yield* CurrentVisitor;
          const { data } = yield* CurrentAreaMarket;
          const wish = { kind: params.kind, changes: payload, by };
          return yield* data.create(params.kind, (yield* ask(wish)) ?? {}, by);
        }),
      )
      .handle(
        'change',
        Effect.fnUntraced(function* ({ params, payload }) {
          const by = yield* CurrentVisitor;
          const { data } = yield* CurrentAreaMarket;
          const before = yield* data.findOne(params.kind, params.id);
          const wish = { kind: params.kind, before, changes: payload, by };
          return yield* data.change(
            params.kind,
            params.id,
            (yield* ask(wish)) ?? {},
            by,
          );
        }),
      ),
  );
  return HttpApiBuilder.layer(PagesApi).pipe(Layer.provide(handlers));
};

/** In memory. What a plugin writes is there afterwards. */
function itemsOf(
  start: NonNullable<PluginServerOptions['items']>,
  services: NonNullable<PluginServerOptions['services']>,
  tell: (change: MarketChange) => Effect.Effect<void>,
): Omit<AreaMarket['data'], 'ask'> {
  const items = new Map<string, readonly Item[]>(
    Object.entries(start) as [string, readonly Item[]][],
  );
  const all = (kind: string) => items.get(kind) ?? [];
  const find = (kind: string, ids: readonly string[]) =>
    ids.flatMap((id) => all(kind).find((item) => item.id === id) ?? []);
  const findOne = (kind: string, id: string) =>
    Effect.suspend((): Effect.Effect<Item, NotFound> => {
      const [found] = find(kind, [id]);
      return found ? Effect.succeed(found) : new NotFound();
    });
  return {
    all: (kind, { filters = {} } = {}) =>
      Effect.sync(() =>
        all(kind).filter((item) =>
          Object.entries(filters).every(
            ([name, value]) => item[name] === value,
          ),
        ),
      ),
    find: (kind, ids) => Effect.sync(() => find(kind, ids)),
    findOne,
    create: Effect.fnUntraced(function* (kind, draft: Body, by) {
      const item = { ...draft, id: `demo:new-${all(kind).length + 1}` };
      items.set(kind, [...all(kind), item]);
      yield* tell({ kind, item, by });
      return item;
    }),
    change: Effect.fnUntraced(function* (kind, id, changes, by) {
      const before = yield* findOne(kind, id);
      const item = { ...before, ...changes, id };
      items.set(
        kind,
        all(kind).map((one) => (one.id === id ? item : one)),
      );
      yield* tell({ kind, item, before, by });
      return item;
    }),
    service: <Contract>(kind: string) => services[kind] as Contract | undefined,
  };
}
