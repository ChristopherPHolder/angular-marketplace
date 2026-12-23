import { FastifyInstance, FastifyPluginAsync, FastifyRequest } from 'fastify';
import {
  CompanySource,
  NewCompany,
  TeamSource,
} from '@marketplace/core/authentication/contract';
import { ListRequest } from '@marketplace/core/api/util';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { NewNotification } from '@marketplace/core/notifications/util';
import { SessionUser } from '@marketplace/core/session/util';
import { Body } from '@marketplace/server/http';
import { Visitor } from '@marketplace/server/session';

/** An order, a listing or anything else, with its source in the id: `demo:12`. */
export interface MarketItem extends Body {
  readonly id: string;
}

/**
 * Everything the market knows, from all of its sources. Nobody checks who is
 * asking: a route does that before it answers with any of it.
 */
export interface MarketItems {
  all(kind: string, request?: ListRequest): Promise<readonly MarketItem[]>;
  /** In the order asked for, without what doesn't exist. */
  find(kind: string, ids: readonly string[]): Promise<readonly MarketItem[]>;
  /** Fails with a 404 if it doesn't exist. */
  findOne(kind: string, id: string): Promise<MarketItem>;
  /**
   * Makes something, as if this person had done it on a page: it is in the
   * history, and whoever it concerns hears about it. Whether they may is up to
   * the caller.
   */
  create(kind: string, draft: Body, by: Visitor): Promise<MarketItem>;
  /** The same for a change. Fails with a 404 if it doesn't exist. */
  change(
    kind: string,
    id: string,
    changes: Body,
    by: Visitor,
  ): Promise<MarketItem>;
  /**
   * Whoever keeps this kind of thing, for what only they can do in one step, such
   * as holding seats: `service<PlaceDesk>('ticket')`. Missing when nobody does.
   */
  service<Contract>(kind: string): Contract | undefined;
}

/** Those who can sign in to the market, also while they aren't here. */
export interface MarketPeople {
  /**
   * With what they may do right now, so ask again each time something happens in
   * their name. `undefined` once they left, or when nobody can say.
   */
  find(personId: string): Promise<MarketPerson | undefined>;
  /** At once, or by email if they aren't looking. */
  tell(personId: string, notification: NewNotification): Promise<void>;
  /**
   * Wherever they work for this company, they have to come in again. For when
   * they may do something else there, or nothing at all.
   */
  signOut(personId: string, sellerId: string): void;
  /**
   * New companies, and who works for them. Missing where a provider keeps that
   * to itself. It does what it is told, so check first who is asking.
   */
  readonly companies?: MarketCompanies;
}

export type MarketCompanies = Pick<CompanySource, 'open' | 'teams'>;
export type { NewCompany, TeamSource };

/** Without anything their identity provider gave us to keep. */
export type MarketPerson = SessionUser & Pick<Visitor, 'sellerId'>;

/** The market a request is about, as far as an area needs it. */
export interface AreaMarket {
  readonly configuration: MarketConfiguration;
  readonly data: MarketItems;
  readonly people: MarketPeople;
  /** For what staff do that isn't a change of an entity. */
  readonly audit: { add(visitor: Visitor, did: string, toWhat: string): void };
}

/** Something was made or changed, by somebody on a page, an area or by itself. */
export interface MarketChange {
  readonly kind: string;
  readonly item: MarketItem;
  /** Nothing, when it is new. */
  readonly before?: MarketItem;
  readonly by: Visitor;
}

export type ChangeListener = (
  change: MarketChange,
  market: AreaMarket,
) => void | Promise<void>;

/** What somebody wants to do on a page. Nothing of it is stored yet. */
export interface MarketWish {
  readonly kind: string;
  /** Nothing, when it is new. */
  readonly before?: MarketItem;
  /** Nothing, when it goes away. */
  readonly changes?: Body;
  readonly by: Visitor;
}

/** Fails to refuse. Answers what is stored instead, or nothing to leave it as it is. */
export type ChangeCheck = (
  wish: MarketWish,
  market: AreaMarket,
) => Body | undefined | Promise<Body | undefined>;

export interface AreaPluginOptions {
  /** The same object for every request to a market, so it can be a key. */
  readonly marketOf: (request: FastifyRequest) => AreaMarket;
  /** Every market there is right now, for what happens without a request. */
  readonly markets: () => readonly AreaMarket[];
  /**
   * Hears about every change in every market, after it was stored. Nobody waits
   * for the listener, and nothing breaks when it fails. What it changes itself
   * is heard as well, so it needs an end: after a few in a row nobody hears it.
   */
  readonly listen: (listener: ChangeListener) => void;
  /**
   * Has a say before somebody makes, changes or removes something of this kind on
   * a page, for rules that depend on the market or on what is in it. Who may
   * touch it at all was checked before. Areas themselves aren't asked.
   */
  readonly check: (kind: string, check: ChangeCheck) => void;
}

/** The routes of an area, in its own library `<area>/server`. */
export type AreaPlugin = FastifyPluginAsync<AreaPluginOptions>;

export interface RegisteredAreaPlugin {
  readonly area: string;
  readonly plugin: AreaPlugin;
}

/** Each of them below `/areas/<area>`, where no entity can be in the way. */
export async function registerAreaPlugins(
  app: FastifyInstance,
  plugins: readonly RegisteredAreaPlugin[],
  options: AreaPluginOptions,
): Promise<void> {
  for (const { area, plugin } of plugins) {
    await app.register(plugin, { ...options, prefix: `/areas/${area}` });
  }
}
