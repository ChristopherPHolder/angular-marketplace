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
import { OpportunitiesStore } from '@marketplace/quoting/opportunities/data-access';
import {
  ForecastValueOptions,
  readForecastValueOptions,
} from '../forecast-value-options';

/** What the groups are called. */
const FORECAST_VALUE_GROUPS: Readonly<Record<string, string>> = {
  loan: 'Loan',
  insurance: 'Insurance',
  transport: 'Transport',
  inspection: 'Inspection',
  valuation: 'Valuation',
  paperwork: 'Paperwork',
};

/** What the open offers come to. */
@Component({
  selector: 'quoting-forecast-value-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (quotes.hasValue()) {
      @if (!quotes.value().items.length) {
        <ds-empty-state [heading]="'No offer is open' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Kind"
          valueLabel="Value"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (quotes.error()) {
      <core-error-message
        message="We couldn’t load the quotes"
        (retry)="quotes.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((quotes.hasValue() && !quotes.value().items.length))`,
  },
})
export class ForecastValueWidget {
  private readonly widget = injectWidget<ForecastValueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OpportunitiesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readForecastValueOptions(this.widget.options);
  protected readonly quotes = this.store.quotes(() => ({ pageSize: 100 }));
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
    for (const one of this.quotes.hasValue()
      ? (this.quotes.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.total?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(FORECAST_VALUE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
