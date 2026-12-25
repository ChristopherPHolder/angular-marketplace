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

/** Lists what a store shows besides its own: `readonly listings = moreOf(ListingLoader)`. */
export function moreOf<T extends Thing>(
  loader: Type<KindLoader<T>>,
  always: ListRequest = {},
): (
  request?: () => ListRequest | undefined,
) => ResourceRef<Page<T> | undefined> {
  const loads = inject(loader);
  return (request = () => ({})) =>
    loads.list(() => withAlways(request(), always));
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
