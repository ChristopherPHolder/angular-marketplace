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
import { SettlementStore } from '@marketplace/saleroom/settlement/data-access';
import { SaleTotalOptions, readSaleTotalOptions } from '../sale-total-options';

/** What the groups are called. */
const SALE_TOTAL_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Being described',
  open: 'Open for bids',
  sold: 'Sold',
  settled: 'Settled',
  unsold: 'Not sold',
  withdrawn: 'Withdrawn',
};

/** What the lots of the sales brought, by what became of them. */
@Component({
  selector: 'saleroom-sale-total-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (lots.hasValue()) {
      @if (!lots.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing has been sold yet' | text"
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
          partLabel="Lots"
          valueLabel="Total"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (lots.error()) {
      <core-error-message
        message="We couldn’t load the lots"
        (retry)="lots.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((lots.hasValue() && !lots.value().items.length))`,
  },
})
export class SaleTotalWidget {
  private readonly widget = injectWidget<SaleTotalOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SettlementStore);
  private readonly texts = inject(Texts);
  protected readonly options = readSaleTotalOptions(this.widget.options);
  protected readonly lots = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.lots.hasValue()
      ? (this.lots.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.highest?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(SALE_TOTAL_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
