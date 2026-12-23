import fastify from 'fastify';
import { onTestFinished } from 'vitest';
import {
  ConfigurationLayer,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { HttpError, sendError } from '@marketplace/server/http';
import {
  AreaMarket,
  AreaPlugin,
  MarketItem,
  registerAreaPlugins,
} from '@marketplace/server/plugins';
import {
  Person,
  SESSION_COOKIE,
  SessionStore,
  knowVisitors,
} from '@marketplace/server/session';
import { Client } from './client';
import { Name, people } from './people';

export interface PluginServerOptions {
  /** What the market has, by kind: `{ order: [sneakers] }`. */
  readonly items?: Readonly<Record<string, readonly { readonly id: string }[]>>;
  readonly configuration?: ConfigurationLayer;
  /** Who keeps a kind of thing and can do more with it: `{ ticket: desk }`. */
  readonly services?: Readonly<Record<string, unknown>>;
}

/**
 * One area's plugin on a small server, with the same sessions, checks and
 * errors as the real one. Addresses start where the plugin's own do.
 */
export async function createPluginServer(
  plugin: AreaPlugin,
  { items = {}, configuration = {}, services = {} }: PluginServerOptions = {},
) {
  const app = fastify({ ajv: { customOptions: { allowUnionTypes: true } } });
  const sessions = new SessionStore();
  const audited: { who?: string; did: string; toWhat: string }[] = [];
  const market: AreaMarket = {
    configuration: mergeConfiguration(
      { market: 'sneakers', name: 'Sneakers' },
      configuration,
    ),
    data: itemsOf(items, services),
    audit: {
      add: ({ user }, did, toWhat) =>
        audited.push({ who: user?.name, did, toWhat }),
    },
  };
  app.setErrorHandler(sendError);
  await knowVisitors(app, sessions);
  await registerAreaPlugins(app, [{ area: 'area', plugin }], {
    marketOf: () => market,
  });
  onTestFinished(() => app.close());
  await app.ready();

  const visitor = () => new Client(app, {}, '/areas/area');
  return {
    visitor,
    /** As one of the `people`, and with more permissions if a test needs them. */
    signedIn: (name: Name, ...permissions: readonly string[]) => {
      const client = visitor();
      const person: Person = people[name];
      const { id } = sessions.open(
        {
          ...person,
          permissions: [...(person.permissions ?? []), ...permissions],
        },
        market.configuration.market,
      );
      client.cookies[SESSION_COOKIE] = id;
      // The server only compares it with what the page sends back.
      client.cookies['XSRF-TOKEN'] = 'token';
      return client;
    },
    /** What staff did, as the audit log has it. */
    audited,
  };
}

function itemsOf(
  items: NonNullable<PluginServerOptions['items']>,
  services: NonNullable<PluginServerOptions['services']>,
): AreaMarket['data'] {
  const made = new Map<string, MarketItem[]>();
  const all = (kind: string) => [
    ...((items[kind] ?? []) as readonly MarketItem[]),
    ...(made.get(kind) ?? []),
  ];
  const find = (kind: string, ids: readonly string[]) =>
    ids.flatMap((id) => all(kind).find((item) => item.id === id) ?? []);
  return {
    all: async (kind, { filters = {} } = {}) =>
      all(kind).filter((item) =>
        Object.entries(filters).every(([name, value]) => item[name] === value),
      ),
    find: async (kind, ids) => find(kind, ids),
    findOne: async (kind, id) => {
      const [found] = find(kind, [id]);
      if (!found) throw new HttpError(404, "This doesn't exist");
      return found;
    },
    create: async (kind, draft) => {
      const before = made.get(kind) ?? [];
      const item = { ...draft, id: `demo:new-${before.length + 1}` };
      made.set(kind, [...before, item]);
      return item;
    },
    service: <Contract>(kind: string) => services[kind] as Contract | undefined,
  };
}
