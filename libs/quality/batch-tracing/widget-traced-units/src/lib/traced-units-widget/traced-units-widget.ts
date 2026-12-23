import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BatchTracingStore } from '@marketplace/quality/batch-tracing/data-access';
import {
  TracedUnitsOptions,
  readTracedUnitsOptions,
} from '../traced-units-options';

/** What the groups are called. */
const TRACED_UNITS_GROUPS: Readonly<Record<string, string>> = {
  received: 'Goods in',
  sold: 'Sold',
  moved: 'Moved',
  counted: 'Counted',
  returned: 'Returned',
  'written-off': 'Written off',
};

/** Units moved, counted by kind of movement. */
@Component({
  selector: 'quality-traced-units-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (stockMovements.hasValue()) {
      @if (!stockMovements.value().items.length) {
        <ds-empty-state [heading]="'Nothing was traced' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Kind"
          valueLabel="Units"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (stockMovements.error()) {
      <core-error-message
        message="We couldn’t load the stock movements"
        (retry)="stockMovements.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockMovements.hasValue() && !stockMovements.value().items.length))`,
  },
})
export class TracedUnitsWidget {
  private readonly widget = injectWidget<TracedUnitsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BatchTracingStore);
  private readonly texts = inject(Texts);
  protected readonly options = readTracedUnitsOptions(this.widget.options);
  protected readonly stockMovements = this.store.list(() => ({
    pageSize: 100,
  }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.stockMovements.hasValue()
      ? (this.stockMovements.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.quantity ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(TRACED_UNITS_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
