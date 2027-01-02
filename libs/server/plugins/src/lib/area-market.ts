import type { Effect } from 'effect';
import {
  CompanySource,
  NewCompany,
  TeamSource,
} from '@marketplace/core/authentication/contract';
import { ListRequest } from '@marketplace/core/api/util';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { NewNotification } from '@marketplace/core/notifications/util';
import { SessionUser } from '@marketplace/core/session/util';
import { SourceError } from '@marketplace/core/sources/util';
import {
  Body,
  Item,
  NotFound,
  Refusal,
  Unavailable,
} from '@marketplace/server/http';
import { Visitor } from '@marketplace/server/session';

/** An order, a listing or anything else, with its source in the id: `demo:12`. */
export type MarketItem = Item;

/**
 * Everything the market knows, from all of its sources. Nobody checks who is
 * asking: a route does that before it answers with any of it.
 */
export interface MarketItems {
  all(
    kind: string,
    request?: ListRequest,
  ): Effect.Effect<readonly MarketItem[]>;
  /** In the order asked for, without what doesn't exist. */
  find(
    kind: string,
    ids: readonly string[],
  ): Effect.Effect<readonly MarketItem[]>;
  findOne(
    kind: string,
    id: string,
  ): Effect.Effect<MarketItem, NotFound | Unavailable>;
  /**
   * Makes something, as if this person had done it on a page: it is in the
   * history, and whoever it concerns hears about it. Whether they may is up to
   * the caller.
   */
  create(
    kind: string,
    draft: Body,
    by: Visitor,
  ): Effect.Effect<MarketItem, SourceError>;
  /**
   * What would be stored if this person made it on a page. Others may have a say
   * there, such as in what somebody pays, and `create` asks nobody.
   */
  ask(kind: string, draft: Body, by: Visitor): Effect.Effect<Body, Refusal>;
  /** Changes something, as if they had done it on a page. */
  change(
    kind: string,
    id: string,
    changes: Body,
    by: Visitor,
  ): Effect.Effect<MarketItem, SourceError | Unavailable>;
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
  find(personId: string): Effect.Effect<MarketPerson | undefined, SourceError>;
  /** At once, or by email if they aren't looking. */
  tell(personId: string, notification: NewNotification): Effect.Effect<void>;
  /**
   * Wherever they work for this company, they have to come in again. For when
   * they may do something else there, or nothing at all.
   */
  signOut(personId: string, sellerId: string): Effect.Effect<void>;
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
  /** Its address, which never changes: `sneakers`. */
  readonly name: string;
  /** What visitors see now. The studio can change it while the server runs. */
  readonly configuration: Effect.Effect<MarketConfiguration>;
  /** Whether visitors get in. One that is being set up is only for its staff. */
  readonly isOpen: Effect.Effect<boolean>;
  readonly data: MarketItems;
  readonly people: MarketPeople;
  /** For what staff do that isn't a change of an entity. */
  readonly audit: {
    add(visitor: Visitor, did: string, toWhat: string): Effect.Effect<void>;
  };
}

/** Something was made or changed, by somebody on a page, an area or by itself. */
export interface MarketChange {
  readonly kind: string;
  readonly item: MarketItem;
  /** Nothing, when it is new. */
  readonly before?: MarketItem;
  readonly by: Visitor;
}

/** What somebody wants to do on a page. Nothing of it is stored yet. */
export interface MarketWish {
  readonly kind: string;
  /** Nothing, when it is new. */
  readonly before?: MarketItem;
  /** Nothing, when it goes away. */
  readonly changes?: Body;
  readonly by: Visitor;
}
