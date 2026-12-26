import { Signal } from '@angular/core';
import { FilterValues } from '@marketplace/core/catalog/util';
import { SearchQuery, SearchResult } from './search-query';

/** A search as a component shows and changes it. `SearchStore` is one. */
export interface SearchView<T> {
  readonly query: Signal<SearchQuery>;
  /**
   * Everything that is asked for in one line, see `writtenSearch()`: also what
   * the page itself always asks. Empty when it asks nothing.
   */
  readonly asked: Signal<string>;
  readonly result: Signal<SearchResult<T> | undefined>;
  readonly pages: Signal<number>;
  readonly isLoading: Signal<boolean>;
  readonly error: Signal<unknown>;
  search(text: string): unknown;
  filter(filters: FilterValues): unknown;
  sortBy(sort: string): unknown;
  goToPage(page: number): unknown;
  /** Forgets the words and the filters. */
  startOver(): unknown;
  reload(): void;
}
