import { Component, computed, input } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SearchCounts } from '@marketplace/core/search/ui';
import { SearchView } from '@marketplace/core/search/util';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingCollection } from '../listing-collection/listing-collection';

const ORDERS: readonly ListOrder[] = [
  { value: '', label: 'Best match' },
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-price', label: 'Most expensive first' },
];

/**
 * What a search for listings found, with everything to change it by. The
 * filters have a place of their own on a page: `<core-search-filters>`.
 *
 * ```html
 * <entity-listing-results [search]="search" />
 * ```
 */
@Component({
  selector: 'entity-listing-results',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    ListingCollection,
    LoadingState,
    SearchCounts,
    TextPipe,
  ],
  templateUrl: './listing-results.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ListingResults {
  readonly search = input.required<SearchView<Listing>>();

  protected readonly orders = ORDERS;
  protected readonly query = computed(() => this.search().query());
  protected readonly isNarrowed = computed(
    () =>
      Boolean(this.query().text) ||
      Object.keys(this.query().filters).length > 0,
  );
}
