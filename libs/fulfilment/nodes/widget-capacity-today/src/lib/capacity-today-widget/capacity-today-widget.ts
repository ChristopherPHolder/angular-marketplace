import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { NodesStore } from '@marketplace/fulfilment/nodes/data-access';
import {
  CapacityTodayOptions,
  readCapacityTodayOptions,
} from '../capacity-today-options';

/** What holds the most. */
@Component({
  selector: 'fulfilment-capacity-today-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (stockItems.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'Nothing is stored' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Item"
          valueLabel="Pieces"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (stockItems.error()) {
      <core-error-message
        message="We couldn’t load the stock"
        (retry)="stockItems.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !rows().length))`,
  },
})
export class CapacityTodayWidget {
  private readonly widget = injectWidget<CapacityTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NodesStore);
  protected readonly options = readCapacityTodayOptions(this.widget.options);
  protected readonly stockItems = this.store.stockItems(() => ({
    pageSize: 100,
  }));
  protected readonly rows = computed(() =>
    (this.stockItems.hasValue()
      ? (this.stockItems.value()?.items ?? [])
      : []
    ).map((one) => ({ label: one.itemName, value: one.quantity })),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
