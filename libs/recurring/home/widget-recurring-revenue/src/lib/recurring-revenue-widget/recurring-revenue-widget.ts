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
import { HomeStore } from '@marketplace/recurring/home/data-access';
import {
  RecurringRevenueOptions,
  readRecurringRevenueOptions,
} from '../recurring-revenue-options';

/** What the groups are called. */
const RECURRING_REVENUE_GROUPS: Readonly<Record<string, string>> = {
  month: 'Monthly',
  quarter: 'Every three months',
  year: 'Yearly',
};

/** What comes in again, by how often it is paid. */
@Component({
  selector: 'recurring-recurring-revenue-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (subscriptions.hasValue()) {
      @if (!subscriptions.value().items.length) {
        <ds-empty-state
          [heading]="'Nobody has subscribed' | text"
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
          partLabel="Period"
          valueLabel="Revenue"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (subscriptions.error()) {
      <core-error-message
        message="We couldn’t load the subscriptions"
        (retry)="subscriptions.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((subscriptions.hasValue() && !subscriptions.value().items.length))`,
  },
})
export class RecurringRevenueWidget {
  private readonly widget = injectWidget<RecurringRevenueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  private readonly texts = inject(Texts);
  protected readonly options = readRecurringRevenueOptions(this.widget.options);
  protected readonly subscriptions = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.subscriptions.hasValue()
      ? (this.subscriptions.value()?.items ?? [])
      : []) {
      const key = String(one.period ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.price?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(RECURRING_REVENUE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
