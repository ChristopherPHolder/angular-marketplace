import {
  ResourceRef,
  Type,
  effect,
  inject,
  resource,
  untracked,
} from '@angular/core';
import {
  ListRequest,
  Page,
  Remembered,
  SharedLoad,
  SharedLoads,
  startWith,
  toQueryParams,
  wholeList,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Kind, Thing } from '@marketplace/core/kinds/util';
import { Session } from '@marketplace/core/session/util';

/** How much of what somebody saw lately stays here. Never a burden. */
const THINGS = 200;
const PAGES = 20;
/** More of one kind nobody looks through in a choice. */
const ALL = 1000;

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
 *
 * Who comes from a list sees at once what the list knew about one, and who goes
 * back sees the list as it was. The newest loads behind it.
 */
export abstract class KindLoader<T extends Thing> {
  protected abstract readonly repository: KindSource<T>;
  private readonly market = inject(MarketStore);
  private readonly shared = inject(SharedLoads);
  private readonly session = inject(Session);
  private readonly seen = new Remembered<T>(THINGS);
  private readonly pages = new Remembered<Page<T>>(PAGES);

  /** One, loaded once for everybody who shows it. Nothing while there is no id. */
  one(id: () => string | undefined): ResourceRef<T | undefined> {
    return this.shared.follow(() => {
      const one = id();
      return one === undefined ? undefined : this.loadingOf(one);
    });
  }

  /** How one of them is loaded, for loaders that know more about it. */
  protected loadingOf(id: string): SharedLoad<T> {
    return {
      id: this.idFor(id),
      known: () => this.seen.get(this.seenAs(id)),
      loader: async () => {
        const one = await this.repository.get(id);
        this.remember([one]);
        return one;
      },
    };
  }

  /** These ones, in this order. */
  many(ids: () => readonly string[]): ResourceRef<readonly T[] | undefined> {
    const found = resource({
      id: this.idFor(`ids:${untracked(ids).join()}`),
      params: ids,
      loader: ({ params }) => this.repository.find(params),
    });
    const known = untracked(ids).map((id) => this.seen.get(this.seenAs(id)));
    // All of them or none: a row that fills up in two steps jumps.
    if (known.length && known.every((one) => one !== undefined)) {
      startWith(found, known);
    }
    return found;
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
    const found = this.shared.follow(() => {
      const asked = request();
      if (!asked) return undefined;
      const id = this.seenAs(nameOf(asked));
      return {
        id,
        known: () => this.pages.get(id),
        loader: () => this.repository.list(asked),
      };
    });
    effect(() => {
      const asked = request();
      const page = found.hasValue() ? found.value() : undefined;
      if (!asked || !page || found.isLoading()) return;
      this.pages.add(this.seenAs(nameOf(asked)), page);
      this.remember(page.items);
    });
    return found;
  }

  /** Every one of them, for a choice that would be wrong without one. */
  all(most = ALL): ResourceRef<readonly T[] | undefined> {
    return this.shared.follow(() => ({
      id: this.idFor('all'),
      loader: () => wholeList((asked) => this.repository.list(asked), most),
    }));
  }

  /** For whoever knows some without this loader, such as a search or a form. */
  remember(all: readonly T[]): void {
    for (const one of all) this.seen.add(this.seenAs(one.id), one);
  }

  /** Whoever signs in next never sees what was here for somebody else. */
  private seenAs(what: string): string {
    return `${untracked(this.session.user)?.id}:${this.idFor(what)}`;
  }

  protected idFor(what: string): string {
    return `${this.repository.kind.name}:${untracked(this.market.configuration).market}:${what}`;
  }
}

const nameOf = (request: ListRequest) =>
  `list:${JSON.stringify(toQueryParams(request))}`;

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
