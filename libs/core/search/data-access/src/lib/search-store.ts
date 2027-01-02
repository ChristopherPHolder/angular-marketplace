import {
  InjectionToken,
  Provider,
  ResourceRef,
  Service,
  computed,
  effect,
  inject,
  linkedSignal,
  resource,
  untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationBehaviorOptions,
  Router,
} from '@angular/router';
import { ApiClient, Remembered, startWith } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  EMPTY_QUERY,
  Facet,
  FilterValues,
  SearchQuery,
  SearchResult,
  SearchView,
  fromSearchParams,
  otherParams,
  pageCount,
  readSearch,
  toSearchParams,
  writtenSearch,
} from '@marketplace/core/search/util';

export interface SearchOptions {
  /** Where to ask, such as `sellers/demo:4/listings`. Everything the market has otherwise. */
  readonly path?: string;
  /**
   * What is always asked for, such as a lower price than before. Not in the
   * address. A function where it changes while the page stays, such as the
   * category somebody is in.
   */
  readonly always?: FilterValues | (() => FilterValues);
}

/** What was found, and by which search. */
interface Found<T> {
  readonly query: SearchQuery;
  readonly result: SearchResult<T>;
}

const SEARCH_OPTIONS = new InjectionToken<SearchOptions>('SearchOptions');

/**
 * For the `providers` of a page component, so everything on that page shares
 * one search and it ends with the page. A function may `inject()` what the path
 * depends on, such as the market.
 */
export function provideSearch(
  options: SearchOptions | (() => SearchOptions) = {},
): Provider[] {
  return [
    typeof options === 'function'
      ? { provide: SEARCH_OPTIONS, useFactory: options }
      : { provide: SEARCH_OPTIONS, useValue: options },
    SearchStore,
  ];
}

/**
 * For the `providers` of a widget: the search of the page it is on, or one of
 * its own on a page without a search. Either way it lives in the web address.
 */
export function provideSharedSearch(
  options: SearchOptions | (() => SearchOptions) = {},
): Provider[] {
  return [
    provideSearch(options)[0],
    {
      provide: SearchStore,
      useFactory: () =>
        inject(SearchStore, { skipSelf: true, optional: true }) ??
        new SearchStore(),
    },
  ];
}

/** The search of the page this is on, for whoever knows what it finds. */
export function injectSearch<T>(): SearchStore<T> {
  return inject<SearchStore<T>>(SearchStore);
}

/**
 * For the page of a search that somebody is about to open, see `ahead` in its
 * description: asks for what it finds first. Call it where `inject()` works.
 */
export function searchAhead(
  params: Readonly<Record<string, string>>,
  always?: FilterValues,
): void {
  const query = fromSearchParams(params);
  inject(ApiClient).ahead(
    marketSearch(),
    askedParams(query, alwaysAsked(always)),
  );
}

/** No market has this many pages. */
const PAST_THE_END = 1000;

/**
 * How many there are of each answer, without any of the things themselves: it
 * asks for a page past the end. Call it where `inject()` works.
 */
export function injectAnswerCounts(
  filters: FilterValues,
): ResourceRef<readonly Facet[] | undefined> {
  const api = inject(ApiClient);
  const path = marketSearch();
  const params = toSearchParams({
    ...EMPTY_QUERY,
    filters,
    page: PAST_THE_END,
  });
  return resource({
    id: `answers:${path}?${new URLSearchParams(params)}`,
    loader: async () =>
      (await api.get<SearchResult<unknown>>(path, params)).facets,
  });
}

const marketSearch = () =>
  `markets/${inject(MarketStore).configuration().market}/search`;

const alwaysAsked = (filters: FilterValues = EMPTY_QUERY.filters) =>
  new URLSearchParams(toSearchParams({ ...EMPTY_QUERY, filters })).toString();

const askedParams = (query: SearchQuery, always: string) => ({
  ...toSearchParams(query),
  ...Object.fromEntries(new URLSearchParams(always)),
});

/** The last searches, for who goes back to one. */
@Service()
class LastSearches extends Remembered<Found<unknown>> {
  constructor() {
    super(20);
  }
}

/**
 * A search that lives in the web address: it can be shared, and going back
 * works. Changing it means navigating, and the results follow.
 */
@Service({ autoProvided: false })
export class SearchStore<T = unknown> implements SearchView<T> {
  private readonly router = inject(Router);
  private readonly api = inject(ApiClient);
  private readonly options = inject(SEARCH_OPTIONS);
  private readonly path = this.options.path ?? marketSearch();
  private readonly params = toSignal(inject(ActivatedRoute).queryParams, {
    requireSync: true,
  });

  /** The same search always has the same key, whatever else is in the address. */
  private readonly key = computed(() =>
    new URLSearchParams(
      toSearchParams(fromSearchParams(this.params())),
    ).toString(),
  );
  readonly query = computed(() =>
    fromSearchParams(Object.fromEntries(new URLSearchParams(this.key()))),
  );

  private readonly always = computed(() => {
    const { always } = this.options;
    return alwaysAsked(typeof always === 'function' ? always() : always);
  });
  readonly asked = computed(() => {
    const { text, filters } = this.query();
    const always = readSearch(this.always());
    return writtenSearch({ text, filters: { ...filters, ...always.filters } });
  });
  /** Everything that is asked for. Searches that differ in what is always asked are different ones. */
  private readonly name = computed(
    () => `${this.path}?${this.key()}&${this.always()}`,
  );

  private readonly found = resource({
    id: `search:${this.name()}`,
    params: () => ({ query: this.query(), always: this.always() }),
    loader: async ({ params: { query, always } }): Promise<Found<T>> => ({
      query,
      result: await this.api.get<SearchResult<T>>(
        this.path,
        askedParams(query, always),
      ),
    }),
  });

  constructor() {
    const last = inject(LastSearches);
    startWith(
      this.found as ResourceRef<Found<T> | undefined>,
      last.get(this.name()) as Found<T> | undefined,
    );
    effect(() => {
      if (!this.found.hasValue() || this.found.isLoading()) return;
      last.add(untracked(this.name), this.found.value());
    });
  }

  /** Stays while the next one loads, so the page doesn't jump. Not in another category: those would be the wrong ones. */
  readonly result = linkedSignal<
    { readonly result?: SearchResult<T>; readonly always: string },
    SearchResult<T> | undefined
  >({
    source: () => ({
      result: this.found.hasValue() ? this.found.value().result : undefined,
      always: this.always(),
    }),
    computation: ({ result, always }, previous) =>
      result ??
      (previous?.source.always === always ? previous.value : undefined),
  }).asReadonly();
  /**
   * For lists that grow: what `showMore()` found, below what was there. Starts
   * over with every other change of the search.
   */
  readonly shown = linkedSignal<
    Found<T> | undefined,
    { readonly query?: SearchQuery; readonly items: readonly T[] }
  >({
    source: () => (this.found.hasValue() ? this.found.value() : undefined),
    computation: (found, previous) => {
      if (!found) return previous?.value ?? { items: [] };
      const { query, result } = found;
      const before = previous?.value;
      return before && isNext(before.query, query)
        ? { query, items: [...before.items, ...result.items] }
        : { query, items: result.items };
    },
  }).asReadonly();
  readonly isLoading = this.found.isLoading;
  readonly error = this.found.error;
  readonly pages = computed(() => {
    const result = this.result();
    return result ? pageCount(result) : 1;
  });

  /** Looking for something else starts again on the first page. */
  search(text: string): Promise<boolean> {
    return this.change({ text });
  }

  filter(filters: FilterValues): Promise<boolean> {
    return this.change({ filters });
  }

  sortBy(sort: string): Promise<boolean> {
    return this.change({ sort });
  }

  goToPage(page: number): Promise<boolean> {
    return this.change({ page });
  }

  /** The next page below this one. People stay where they are in the list. */
  showMore(): Promise<boolean> {
    return this.change(
      { page: this.query().page + 1 },
      { scroll: 'manual', replaceUrl: true },
    );
  }

  /** Keeps the words, forgets the filters. */
  clearFilters(): Promise<boolean> {
    return this.filter(EMPTY_QUERY.filters);
  }

  startOver(): Promise<boolean> {
    return this.change({ text: '', filters: EMPTY_QUERY.filters });
  }

  reload(): void {
    this.found.reload();
  }

  private change(
    changes: Partial<SearchQuery>,
    behavior?: NavigationBehaviorOptions,
  ): Promise<boolean> {
    const query = { ...this.query(), page: 1, ...changes };
    const target = this.router.parseUrl(this.router.url);
    target.queryParams = {
      ...otherParams(target.queryParams),
      ...toSearchParams(query),
    };
    return this.router.navigateByUrl(target, behavior);
  }
}

/** Whether it is the same search, one page further. */
function isNext(before: SearchQuery | undefined, query: SearchQuery): boolean {
  if (before?.page !== query.page - 1) return false;
  const keyOf = (one: SearchQuery) =>
    new URLSearchParams(toSearchParams({ ...one, page: 1 })).toString();
  return keyOf(before) === keyOf(query);
}
