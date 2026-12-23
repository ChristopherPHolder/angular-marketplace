import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ExchangesStore } from '@marketplace/returns-center/exchanges/data-access';
import {
  KeptRevenueOptions,
  readKeptRevenueOptions,
} from '../kept-revenue-options';

/** What the groups are called. */
const KEPT_REVENUE_GROUPS: Readonly<Record<string, string>> = {
  placed: 'Ordered',
  paid: 'Paid',
  preparing: 'Being prepared',
  ready: 'Ready for pickup',
  shipped: 'On its way',
  delivered: 'Delivered',
  returned: 'Returned',
  cancelled: 'Cancelled',
};

/** Value of orders that were exchanged, by state. */
@Component({
  selector: 'returns-center-kept-revenue-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (orders.hasValue()) {
      @if (!orders.value().items.length) {
        <ds-empty-state [heading]="'No exchanges yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Value"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load the orders"
        (retry)="orders.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !orders.value().items.length))`,
  },
})
export class KeptRevenueWidget {
  private readonly widget = injectWidget<KeptRevenueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ExchangesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readKeptRevenueOptions(this.widget.options);
  protected readonly orders = this.store.list(() => ({ pageSize: 100 }));
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly format = computed(() => ({
    style: 'currency' as const,
    currency: this.currency(),
    maximumFractionDigits: 0,
  }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.orders.hasValue()
      ? (this.orders.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.total?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(KEPT_REVENUE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
