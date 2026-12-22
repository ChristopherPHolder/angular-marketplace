import {
  InjectionToken,
  Provider,
  Service,
  computed,
  inject,
  linkedSignal,
  resource,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiClient } from '@marketplace/core/api/util';
import {
  EMPTY_QUERY,
  FilterValues,
  SearchQuery,
  SearchResult,
  fromSearchParams,
  otherParams,
  pageCount,
  toSearchParams,
} from '@marketplace/core/search/util';

export interface SearchOptions {
  /** Where to ask, such as `search` or `sellers/demo:4/listings`. */
  readonly path: string;
  /** What is always asked for, such as a lower price than before. Not in the address. */
  readonly always?: FilterValues;
}

const SEARCH_OPTIONS = new InjectionToken<SearchOptions>('SearchOptions');

/**
 * For the `providers` of a page component, so everything on that page shares
 * one search and it ends with the page. A function may `inject()` what the path
 * depends on, such as the market.
 */
export function provideSearch(
  options: SearchOptions | (() => SearchOptions),
): Provider[] {
  return [
    typeof options === 'function'
      ? { provide: SEARCH_OPTIONS, useFactory: options }
      : { provide: SEARCH_OPTIONS, useValue: options },
    SearchStore,
  ];
}

/** The search of the page this is on, for whoever knows what it finds. */
export function injectSearch<T>(): SearchStore<T> {
  return inject<SearchStore<T>>(SearchStore);
}

/**
 * A search that lives in the web address: it can be shared, and going back
 * works. Changing it means navigating, and the results follow.
 */
@Service({ autoProvided: false })
export class SearchStore<T = unknown> {
  private readonly router = inject(Router);
  private readonly api = inject(ApiClient);
  private readonly options = inject(SEARCH_OPTIONS);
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

  private readonly found = resource({
    id: `search:${this.options.path}?${this.key()}`,
    params: this.query,
    loader: ({ params }) =>
      this.api.get<SearchResult<T>>(
        this.options.path,
        toSearchParams({
          ...params,
          filters: { ...params.filters, ...this.options.always },
        }),
      ),
  });

  /** Stays while the next one loads, so the page doesn't jump. */
  readonly result = linkedSignal<
    SearchResult<T> | undefined,
    SearchResult<T> | undefined
  >({
    source: () => (this.found.hasValue() ? this.found.value() : undefined),
    computation: (result, previous) => result ?? previous?.value,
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

  /** Keeps the words, forgets the filters. */
  clearFilters(): Promise<boolean> {
    return this.filter(EMPTY_QUERY.filters);
  }

  reload(): void {
    this.found.reload();
  }

  private change(changes: Partial<SearchQuery>): Promise<boolean> {
    const query = { ...this.query(), page: 1, ...changes };
    const target = this.router.parseUrl(this.router.url);
    target.queryParams = {
      ...otherParams(target.queryParams),
      ...toSearchParams(query),
    };
    return this.router.navigateByUrl(target);
  }
}
