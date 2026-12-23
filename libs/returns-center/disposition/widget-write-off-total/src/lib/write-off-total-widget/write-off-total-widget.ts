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
import { DispositionStore } from '@marketplace/returns-center/disposition/data-access';
import {
  WriteOffTotalOptions,
  readWriteOffTotalOptions,
} from '../write-off-total-options';

/** What the groups are called. */
const WRITE_OFF_TOTAL_GROUPS: Readonly<Record<string, string>> = {
  available: 'Available',
  checking: 'Being checked',
  blocked: 'Blocked',
  'written-off': 'Written off',
};

/** Value of stock by what became of it. */
@Component({
  selector: 'returns-center-write-off-total-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (stockItems.hasValue()) {
      @if (!stockItems.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing was written off' | text"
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
          valueLabel="Value"
          [parts]="entries()"
          [format]="format()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !stockItems.value().items.length))`,
  },
})
export class WriteOffTotalWidget {
  private readonly widget = injectWidget<WriteOffTotalOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DispositionStore);
  private readonly texts = inject(Texts);
  protected readonly options = readWriteOffTotalOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.stockItems.hasValue()
      ? (this.stockItems.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.unitCost?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(WRITE_OFF_TOTAL_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
