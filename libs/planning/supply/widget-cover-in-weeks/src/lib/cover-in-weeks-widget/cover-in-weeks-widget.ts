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
import { SupplyStore } from '@marketplace/planning/supply/data-access';
import {
  CoverInWeeksOptions,
  readCoverInWeeksOptions,
} from '../cover-in-weeks-options';

/** What the groups are called. */
const COVER_IN_WEEKS_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Draft',
  waiting: 'To approve',
  approved: 'Approved',
  ordered: 'Ordered',
  'partly-received': 'Partly here',
  received: 'Received',
  cancelled: 'Cancelled',
};

/** What the orders come to, by state. */
@Component({
  selector: 'planning-cover-in-weeks-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (purchaseOrders.hasValue()) {
      @if (!purchaseOrders.value().items.length) {
        <ds-empty-state [heading]="'Nothing was ordered' | text" [level]="3" />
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
    } @else if (purchaseOrders.error()) {
      <core-error-message
        message="We couldn’t load the purchase orders"
        (retry)="purchaseOrders.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((purchaseOrders.hasValue() && !purchaseOrders.value().items.length))`,
  },
})
export class CoverInWeeksWidget {
  private readonly widget = injectWidget<CoverInWeeksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplyStore);
  private readonly texts = inject(Texts);
  protected readonly options = readCoverInWeeksOptions(this.widget.options);
  protected readonly purchaseOrders = this.store.list(() => ({
    pageSize: 100,
  }));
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
    for (const one of this.purchaseOrders.hasValue()
      ? (this.purchaseOrders.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.total?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(COVER_IN_WEEKS_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
