import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { TimelinesStore } from '@marketplace/customers/timelines/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CustomerSummaryOptions,
  readCustomerSummaryOptions,
} from '../customer-summary-options';

/** What became of what customers ordered. */
@Component({
  selector: 'customers-customer-summary-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (orders.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state
          [heading]="'There are no orders yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="State"
          valueLabel="Orders"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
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
export class CustomerSummaryWidget {
  private readonly widget = injectWidget<CustomerSummaryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TimelinesStore);
  protected readonly options = readCustomerSummaryOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() => {
    const items = this.orders.hasValue()
      ? (this.orders.value()?.items ?? [])
      : [];
    const groups = [
      ['delivered', 'Delivered'],
      ['shipped', 'On the way'],
      ['returned', 'Sent back'],
    ] as const;
    return groups
      .map(([value, label]) => ({
        label,
        value: items.filter((one) => one.status === value).length,
      }))
      .filter((row) => row.value > 0);
  });
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
