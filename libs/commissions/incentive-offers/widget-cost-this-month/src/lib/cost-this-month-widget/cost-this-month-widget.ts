import { Component, computed, inject } from '@angular/core';
import { IncentiveOffersStore } from '@marketplace/commissions/incentive-offers/data-access';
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
  CostThisMonthOptions,
  readCostThisMonthOptions,
} from '../cost-this-month-options';

/** What the groups are called. */
const COST_THIS_MONTH_GROUPS: Readonly<Record<string, string>> = {
  percentage: 'Percentage off',
  amount: 'Amount off',
  'free-delivery': 'Free delivery',
  bundle: 'Bundle',
  reward: 'Reward',
};

/** What the offers give away, type by type. */
@Component({
  selector: 'commissions-cost-this-month-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (promotions.hasValue()) {
      @if (!promotions.value().items.length) {
        <ds-empty-state [heading]="'No offer is running' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Type"
          valueLabel="Given"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (promotions.error()) {
      <core-error-message
        message="We couldn’t load the promotions"
        (retry)="promotions.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class CostThisMonthWidget {
  private readonly widget = injectWidget<CostThisMonthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IncentiveOffersStore);
  private readonly texts = inject(Texts);
  protected readonly options = readCostThisMonthOptions(this.widget.options);
  protected readonly promotions = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.promotions.hasValue()
      ? (this.promotions.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.amount?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(COST_THIS_MONTH_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
