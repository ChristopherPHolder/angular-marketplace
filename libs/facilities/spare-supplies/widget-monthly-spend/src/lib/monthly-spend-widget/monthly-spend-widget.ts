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
import { SpareSuppliesStore } from '@marketplace/facilities/spare-supplies/data-access';
import {
  MonthlySpendOptions,
  readMonthlySpendOptions,
} from '../monthly-spend-options';

/** What the groups are called. */
const MONTHLY_SPEND_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Draft',
  waiting: 'To approve',
  approved: 'Approved',
  rejected: 'Declined',
  ordered: 'Ordered',
  cancelled: 'Cancelled',
};

/** What requests come to, by state. */
@Component({
  selector: 'facilities-monthly-spend-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (requisitions.hasValue()) {
      @if (!requisitions.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing was requested' | text"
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
          valueLabel="Total"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (requisitions.error()) {
      <core-error-message
        message="We couldn’t load the requisitions"
        (retry)="requisitions.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((requisitions.hasValue() && !requisitions.value().items.length))`,
  },
})
export class MonthlySpendWidget {
  private readonly widget = injectWidget<MonthlySpendOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SpareSuppliesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readMonthlySpendOptions(this.widget.options);
  protected readonly requisitions = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.requisitions.hasValue()
      ? (this.requisitions.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.total?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(MONTHLY_SPEND_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
