import fastify, { FastifyPluginAsync } from 'fastify';
import { onTestFinished } from 'vitest';
import {
  ConfigurationLayer,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { Body, HttpError, sendError } from '@marketplace/server/http';
import {
  AreaMarket,
  AreaPlugin,
  ChangeCheck,
  ChangeListener,
  MarketChange,
  MarketCompanies,
  MarketItem,
  MarketWish,
  registerAreaPlugins,
} from '@marketplace/server/plugins';
import {
  Person,
  SESSION_COOKIE,
  SessionStore,
  knowVisitors,
  toSessionUser,
} from '@marketplace/server/session';
import { Client } from './client';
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

/**
 * One area's plugin on a small server, with the same sessions, checks and
 * errors as the real one. Addresses start where the plugin's own do.
 */
export async function createPluginServer(
  plugin: AreaPlugin,
  {
    items = {},
    configuration = {},
    services = {},
    companies,
  }: PluginServerOptions = {},
) {
  const app = fastify({ ajv: { customOptions: { allowUnionTypes: true } } });
  const sessions = new SessionStore();
  const told: { to: string; topic: string }[] = [];
  const signedOut: { who: string; of: string }[] = [];
  const listeners: ChangeListener[] = [];
  const checks: { kind: string; check: ChangeCheck }[] = [];
  const audited: { who?: string; did: string; toWhat: string }[] = [];
  const market: AreaMarket = {
    configuration: mergeConfiguration(
      { market: 'sneakers', name: 'Sneakers' },
      configuration,
    ),
    data: itemsOf(items, services, (change) =>
      listeners.forEach((hear) => void hear(change, market)),
    ),
    people: {
      companies,
      async find(id) {
        const person: Person | undefined = await createAccounts().find?.(id);
        return (
          person && { ...toSessionUser(person), sellerId: person.sellerId }
        );
      },
      tell: async (to, { topic }) => void told.push({ to, topic }),
      signOut: (who, of) => signedOut.push({ who, of }),
    },
    audit: {
      add: ({ user }, did, toWhat) =>
        audited.push({ who: user?.name, did, toWhat }),
    },
  };
  app.setErrorHandler(sendError);
  await knowVisitors(app, sessions);
  await registerAreaPlugins(app, [{ area: 'area', plugin }], {
    marketOf: () => market,
    markets: () => [market],
    listen: (hear) => listeners.push(hear),
    check: (kind, check) => checks.push({ kind, check }),
  });
  await app.register(
    pagesOf(market, async (kind, wish) => {
      let { changes } = wish;
      for (const one of checks.filter((check) => check.kind === kind)) {
        changes =
          (await one.check({ kind, ...wish, changes }, market)) ?? changes;
      }
      return changes ?? {};
    }),
    { prefix: '/areas/area/pages' },
  );
  onTestFinished(() => app.close());
  await app.ready();

  const visitor = () => new Client(app, {}, '/areas/area');
  const open = (name: Name, permissions: readonly string[]) => {
    const client = visitor();
    const person: Person = people[name];
    const session = sessions.open(
      {
        ...person,
        permissions: [...(person.permissions ?? []), ...permissions],
      },
      market.configuration.market,
    );
    client.cookies[SESSION_COOKIE] = session.token;
    // The server only compares it with what the page sends back.
    client.cookies['XSRF-TOKEN'] = 'token';
    return { client, session };
  };
  return {
    visitor,
    /** As one of the `people`, and with more permissions if a test needs them. */
    signedIn: (name: Name, ...permissions: readonly string[]) =>
      open(name, permissions).client,
    /** The same, a moment after they said once more that it is them. */
    confirmed: (name: Name, ...permissions: readonly string[]) => {
      const { client, session } = open(name, permissions);
      session.confirmedUntil = session.until;
      return client;
    },
    /** What staff did, as the audit log has it. */
    audited,
    /** Who got which notification. */
    told,
    /** Who had to come in again, and to which shop. */
    signedOut,
    /** What the market has now. */
    data: market.data,
  };
}

/**
 * What a page writes: `put('/pages/article/demo:1', { title: 'Hello' })`. Only the
 * plugin itself is asked. Who may touch a kind at all is up to the real server.
 */
const pagesOf =
  (
    { data }: AreaMarket,
    ask: (kind: string, wish: Omit<MarketWish, 'kind'>) => Promise<Body>,
  ): FastifyPluginAsync =>
  async (app) => {
    app.post<{ Params: { kind: string }; Body: Body }>(
      '/:kind',
      async ({ params: { kind }, body, visitor }) =>
        data.create(
          kind,
          await ask(kind, { changes: body, by: visitor }),
          visitor,
        ),
    );
    app.put<{ Params: { kind: string; id: string }; Body: Body }>(
      '/:kind/:id',
      async ({ params: { kind, id }, body, visitor }) => {
        const before = await data.findOne(kind, id);
        const changes = await ask(kind, { before, changes: body, by: visitor });
        return data.change(kind, id, changes, visitor);
      },
    );
  };

/** In memory. What a plugin writes is there afterwards. */
function itemsOf(
  start: NonNullable<PluginServerOptions['items']>,
  services: NonNullable<PluginServerOptions['services']>,
  tell: (change: MarketChange) => void,
): AreaMarket['data'] {
  const items = new Map<string, readonly MarketItem[]>(
    Object.entries(start) as [string, readonly MarketItem[]][],
  );
  const all = (kind: string) => items.get(kind) ?? [];
  const find = (kind: string, ids: readonly string[]) =>
    ids.flatMap((id) => all(kind).find((item) => item.id === id) ?? []);
  const findOne = (kind: string, id: string) => {
    const [found] = find(kind, [id]);
    if (!found) throw new HttpError(404, "This doesn't exist");
    return found;
  };
  return {
    all: async (kind, { filters = {} } = {}) =>
      all(kind).filter((item) =>
        Object.entries(filters).every(([name, value]) => item[name] === value),
      ),
    find: async (kind, ids) => find(kind, ids),
    findOne: async (kind, id) => findOne(kind, id),
    create: async (kind, draft, by) => {
      const item = { ...draft, id: `demo:new-${all(kind).length + 1}` };
      items.set(kind, [...all(kind), item]);
      tell({ kind, item, by });
      return item;
    },
    change: async (kind, id, changes, by) => {
      const before = findOne(kind, id);
      const item = { ...before, ...changes, id };
      items.set(
        kind,
        all(kind).map((one) => (one.id === id ? item : one)),
      );
      tell({ kind, item, before, by });
      return item;
    },
    service: <Contract>(kind: string) => services[kind] as Contract | undefined,
  };
}
