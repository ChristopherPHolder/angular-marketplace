import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { FilterValues } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import {
  EMPTY_QUERY,
  fromSearchParams,
  toSearchParams,
} from '@marketplace/core/search/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Dialog } from '@marketplace/design-system/dialog';
import { SelectOption } from '@marketplace/design-system/select';
import {
  QueryStore,
  RecentSearches,
  suggestionsFor,
} from '@marketplace/search/query/data-access';
import { DayRange } from '@marketplace/toolkit/dates';
import { SearchBarOptions, readSearchBarOptions } from '../search-bar-options';
import { SearchBarSimple } from '../search-bar-simple/search-bar-simple';
import { SearchBarWithCategory } from '../search-bar-with-category/search-bar-with-category';
import { SearchBarWithPlaceAndDates } from '../search-bar-with-place-and-dates/search-bar-with-place-and-dates';
import { SearchPanel } from '../search-panel/search-panel';

/** What somebody asked for. Without words it is everything there is. */
export interface Asked {
  readonly text: string;
  readonly filters?: FilterValues;
  readonly days?: DayRange | null;
}

/** Where people say what they are looking for, from any page. */
@Component({
  selector: 'search-search-bar-widget',
  imports: [
    Dialog,
    SearchBarSimple,
    SearchBarWithCategory,
    SearchBarWithPlaceAndDates,
    SearchPanel,
    TextPipe,
  ],
  template: `@switch (design) {
      @case ('with-category') {
        <search-search-bar-with-category
          [options]="options"
          [text]="text()"
          [suggestions]="suggestions()"
          [categories]="categories()"
          (typed)="typed.set($event)"
          (searched)="search($event)"
          (opened)="isOpen.set(true)"
        />
      }
      @case ('with-place-and-dates') {
        <search-search-bar-with-place-and-dates
          [options]="options"
          [text]="text()"
          [suggestions]="suggestions()"
          (typed)="typed.set($event)"
          (searched)="search($event)"
          (opened)="isOpen.set(true)"
        />
      }
      @default {
        <search-search-bar-simple
          [options]="options"
          [text]="text()"
          [suggestions]="suggestions()"
          (typed)="typed.set($event)"
          (searched)="search($event)"
          (opened)="isOpen.set(true)"
        />
      }
    }
    <ds-dialog
      size="large"
      [(open)]="isOpen"
      [heading]="'Search' | text"
      [closeLabel]="'Close' | text"
    >
      <search-search-panel
        [placeholder]="options.placeholder"
        [suggestions]="suggestions()"
        [recent]="recentTexts()"
        (typed)="typed.set($event)"
        (searched)="search({ text: $event })"
      />
    </ds-dialog>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class SearchBarWidget {
  private readonly widget = injectWidget<SearchBarOptions>();
  private readonly store = inject(QueryStore);
  private readonly market = inject(MarketStore);
  private readonly router = inject(Router);
  private readonly recent = inject(RecentSearches);
  protected readonly design = this.widget.design ?? 'simple';
  protected readonly options = readSearchBarOptions(this.widget.options);
  private readonly params = toSignal(inject(ActivatedRoute).queryParams, {
    requireSync: true,
  });
  protected readonly text = computed(
    () => fromSearchParams(this.params()).text,
  );
  protected readonly typed = linkedSignal(() => this.text());
  private readonly found = suggestionsFor(this.typed);
  protected readonly suggestions = computed(() =>
    this.found.hasValue() ? (this.found.value() ?? []) : [],
  );
  private readonly sorted = this.store.list(() => ({
    sort: 'position',
    filters: { status: 'visible' },
    pageSize: 40,
  }));
  protected readonly categories = computed((): readonly SelectOption[] =>
    (this.sorted.hasValue() ? (this.sorted.value()?.items ?? []) : []).map(
      ({ id, name }) => ({ value: id, label: name }),
    ),
  );
  protected readonly isOpen = signal(false);
  protected readonly recentTexts = this.recent.texts;

  protected search({ text, filters = {}, days }: Asked): void {
    this.isOpen.set(false);
    this.recent.remember(text);
    const { market } = this.market.configuration();
    const before = this.options.keepsFilters
      ? fromSearchParams(this.params())
      : EMPTY_QUERY;
    void this.router.navigate([marketUrl(market, 'search/results/results')], {
      queryParams: {
        ...toSearchParams({
          ...before,
          text,
          filters: { ...before.filters, ...filters },
          page: 1,
        }),
        ...days,
      },
    });
  }
}
