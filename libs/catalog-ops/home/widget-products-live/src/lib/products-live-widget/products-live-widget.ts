import { Component, computed, inject } from '@angular/core';
import { HomeStore } from '@marketplace/catalog-ops/home/data-access';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ProductsLiveOptions,
  readProductsLiveOptions,
} from '../products-live-options';

/** What the groups are called. */
const PRODUCTS_LIVE_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Draft',
  review: 'In review',
  live: 'Live',
  reserved: 'Reserved',
  paused: 'Paused',
  sold: 'Sold',
  expired: 'Expired',
  rejected: 'Rejected',
};

/** How many are live, waiting or gone. */
@Component({
  selector: 'catalog-ops-products-live-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (listings.hasValue()) {
      @if (!listings.value().items.length) {
        <ds-empty-state
          [heading]="'There are no listings' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Listings"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (listings.error()) {
      <core-error-message
        message="We couldn’t load the listings"
        (retry)="listings.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class ProductsLiveWidget {
  private readonly widget = injectWidget<ProductsLiveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  private readonly texts = inject(Texts);
  protected readonly options = readProductsLiveOptions(this.widget.options);
  protected readonly listings = this.store.listings(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.listings.hasValue()
      ? (this.listings.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(PRODUCTS_LIVE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
