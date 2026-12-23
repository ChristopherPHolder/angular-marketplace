import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ExchangeRiskStore } from '@marketplace/cross-border/exchange-risk/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ExposureTodayOptions,
  readExposureTodayOptions,
} from '../exposure-today-options';

/** What the groups are called. */
const EXPOSURE_TODAY_GROUPS: Readonly<Record<string, string>> = {
  transfer: 'Transfer',
  'direct-debit': 'Direct debit',
  card: 'Card',
  fee: 'Bank fee',
};

/** Money in motion by way of payment. */
@Component({
  selector: 'cross-border-exposure-today-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (bankTransactions.hasValue()) {
      @if (!bankTransactions.value().items.length) {
        <ds-empty-state [heading]="'No exposure today' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Method"
          valueLabel="Amount"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (bankTransactions.error()) {
      <core-error-message
        message="We couldn’t load the bank movements"
        (retry)="bankTransactions.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bankTransactions.hasValue() && !bankTransactions.value().items.length))`,
  },
})
export class ExposureTodayWidget {
  private readonly widget = injectWidget<ExposureTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ExchangeRiskStore);
  private readonly texts = inject(Texts);
  protected readonly options = readExposureTodayOptions(this.widget.options);
  protected readonly bankTransactions = this.store.list(() => ({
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
    for (const one of this.bankTransactions.hasValue()
      ? (this.bankTransactions.value()?.items ?? [])
      : []) {
      const key = String(one.method ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.amount?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(EXPOSURE_TODAY_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
