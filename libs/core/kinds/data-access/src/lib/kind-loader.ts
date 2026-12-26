import { ResourceRef, Type, inject, resource, untracked } from '@angular/core';
import {
  ListRequest,
  Page,
  SharedLoad,
  SharedLoads,
  toQueryParams,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Kind, Thing } from '@marketplace/core/kinds/util';

/** What a loader asks. */
export interface KindSource<T extends Thing> {
  readonly kind: Kind<T>;
  get(id: string): Promise<T>;
  find(ids: readonly string[]): Promise<readonly T[]>;
  list(request?: ListRequest): Promise<Page<T>>;
}

/**
 * Loads things of one kind for a page and follows what is asked for. Call it
 * where `inject()` works. What the server loaded is sent along, under an id that
 * says what it holds, so the functions have to know their answer at construction.
 */
export abstract class KindLoader<T extends Thing> {
  protected abstract readonly repository: KindSource<T>;
  private readonly market = inject(MarketStore);
  private readonly shared = inject(SharedLoads);

  /** One, loaded once for everybody who shows it. Nothing while there is no id. */
  one(id: () => string | undefined): ResourceRef<T | undefined> {
    return this.shared.follow(() => {
      const one = id();
      return one === undefined ? undefined : this.loadingOf(one);
    });
  }

  /** How one of them is loaded, for loaders that know more about it. */
  protected loadingOf(id: string): SharedLoad<T> {
    return { id: this.idFor(id), loader: () => this.repository.get(id) };
  }

  /** These ones, in this order. */
  many(ids: () => readonly string[]): ResourceRef<readonly T[] | undefined> {
    return resource({
      id: this.idFor(`ids:${untracked(ids).join()}`),
      params: ids,
      loader: ({ params }) => this.repository.find(params),
    });
  }

  /** The same for ids that are only known once something else is here. */
  some(
    ids: () => readonly string[] | undefined,
  ): ResourceRef<readonly T[] | undefined> {
    return this.shared.follow(() => {
      const all = ids();
      return (
        all && {
          id: this.idFor(`ids:${all.join()}`),
          loader: () => this.repository.find(all),
        }
      );
    });
  }

  /** One page of them, the way the request describes. Nothing is loaded while there is none. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<T> | undefined> {
    const first = untracked(request);
    return resource({
      id: this.idFor(
        first ? `list:${JSON.stringify(toQueryParams(first))}` : 'no list',
      ),
      params: request,
      loader: ({ params }) => this.repository.list(params),
    });
  }

  protected idFor(what: string): string {
    return `${this.repository.kind.name}:${untracked(this.market.configuration).market}:${what}`;
  }
}

/** What a store shows besides its own. */
export interface More<T> {
  /** A page of them. */
  (request?: () => ListRequest | undefined): ResourceRef<Page<T> | undefined>;
  /** The ones that something else names. */
  readonly some: (
    ids: () => readonly string[] | undefined,
  ) => ResourceRef<readonly T[] | undefined>;
}

/** Lists what a store shows besides its own: `readonly listings = moreOf(ListingLoader)`. */
export function moreOf<T extends Thing>(
  loader: Type<KindLoader<T>>,
  always: ListRequest = {},
): More<T> {
  const loads = inject(loader);
  return Object.assign(
    (request: () => ListRequest | undefined = () => ({})) =>
      loads.list(() => withAlways(request(), always)),
    { some: (ids: () => readonly string[] | undefined) => loads.some(ids) },
  );
}

/** The same for one of them: `readonly listing = oneOf(ListingLoader)`. */
export function oneOf<T extends Thing>(
  loader: Type<KindLoader<T>>,
): (id: () => string | undefined) => ResourceRef<T | undefined> {
  const loads = inject(loader);
  return (id) => loads.one(id);
}

export const withAlways = (
  asked: ListRequest | undefined,
  always: ListRequest,
): ListRequest | undefined => asked && { ...always, ...asked };
