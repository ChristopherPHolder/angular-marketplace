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
import { LongTermStore } from '@marketplace/rentals/long-term/data-access';
import {
  MonthlyBillingOptions,
  readMonthlyBillingOptions,
} from '../monthly-billing-options';

/** What the groups are called. */
const MONTHLY_BILLING_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Draft',
  review: 'Being agreed',
  signed: 'Signed',
  ended: 'Ended',
  cancelled: 'Cancelled',
};

/** What long rentals are worth, by where they stand. */
@Component({
  selector: 'rentals-monthly-billing-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (contracts.hasValue()) {
      @if (!contracts.value().items.length) {
        <ds-empty-state
          [heading]="'There are no contracts' | text"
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
    } @else if (contracts.error()) {
      <core-error-message
        message="We couldn’t load the contracts"
        (retry)="contracts.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((contracts.hasValue() && !contracts.value().items.length))`,
  },
})
export class MonthlyBillingWidget {
  private readonly widget = injectWidget<MonthlyBillingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LongTermStore);
  private readonly texts = inject(Texts);
  protected readonly options = readMonthlyBillingOptions(this.widget.options);
  protected readonly contracts = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.contracts.hasValue()
      ? (this.contracts.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.value?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(MONTHLY_BILLING_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
