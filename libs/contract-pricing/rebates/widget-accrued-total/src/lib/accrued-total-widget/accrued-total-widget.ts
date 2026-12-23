import { Component, computed, inject } from '@angular/core';
import { RebatesStore } from '@marketplace/contract-pricing/rebates/data-access';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  AccruedTotalOptions,
  readAccruedTotalOptions,
} from '../accrued-total-options';

/** What the groups are called. */
const ACCRUED_TOTAL_GROUPS: Readonly<Record<string, string>> = {
  scheduled: 'Planned',
  held: 'On hold',
  sent: 'On its way',
  paid: 'Arrived',
  failed: 'Failed',
  cancelled: 'Cancelled',
};

/** What is scheduled, held and paid. */
@Component({
  selector: 'contract-pricing-accrued-total-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (payouts.hasValue()) {
      @if (!payouts.value().items.length) {
        <ds-empty-state
          [heading]="'No rebate was paid yet' | text"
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
          valueLabel="Amount"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (payouts.error()) {
      <core-error-message
        message="We couldn’t load the payouts"
        (retry)="payouts.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payouts.hasValue() && !payouts.value().items.length))`,
  },
})
export class AccruedTotalWidget {
  private readonly widget = injectWidget<AccruedTotalOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RebatesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readAccruedTotalOptions(this.widget.options);
  protected readonly payouts = this.store.payouts(() => ({ pageSize: 100 }));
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
    for (const one of this.payouts.hasValue()
      ? (this.payouts.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.amount?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(ACCRUED_TOTAL_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
