import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TodayStore } from '@marketplace/stores/today/data-access';
import {
  StoreSalesOptions,
  readStoreSalesOptions,
} from '../store-sales-options';

/** What was sold, by how it reaches the buyer. */
@Component({
  selector: 'stores-store-sales-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (orders.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'Nothing was sold yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="Way"
          valueLabel="Sales"
          [parts]="entries()"
          [format]="{
            style: 'currency',
            currency: currency(),
            maximumFractionDigits: 0,
          }"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !rows().length))`,
  },
})
export class StoreSalesWidget {
  private readonly widget = injectWidget<StoreSalesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  protected readonly options = readStoreSalesOptions(this.widget.options);
  protected readonly orders = this.store.list(() => ({ pageSize: 100 }));
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly rows = computed(() => {
    const items = this.orders.hasValue()
      ? (this.orders.value()?.items ?? [])
      : [];
    const groups = [
      ['pickup', 'Picked up'],
      ['parcel', 'Sent as a parcel'],
      ['freight', 'Sent as freight'],
    ] as const;
    return groups
      .map(([value, label]) => ({
        label,
        value: items
          .filter((one) => one.deliveryMode === value)
          .reduce((all, one) => all + one.total.amount, 0),
      }))
      .filter((row) => row.value > 0);
  });
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
