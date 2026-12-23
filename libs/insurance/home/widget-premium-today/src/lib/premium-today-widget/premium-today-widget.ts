import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/insurance/home/data-access';
import {
  PremiumTodayOptions,
  readPremiumTodayOptions,
} from '../premium-today-options';

/** What the covers bring in. */
@Component({
  selector: 'insurance-premium-today-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (covers.hasValue()) {
      @if (!covers.value().items.length) {
        <ds-empty-state [heading]="'No premiums yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Product"
          valueLabel="Premium"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (covers.error()) {
      <core-error-message
        message="We couldn’t load the covers"
        (retry)="covers.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((covers.hasValue() && !covers.value().items.length))`,
  },
})
export class PremiumTodayWidget {
  private readonly widget = injectWidget<PremiumTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readPremiumTodayOptions(this.widget.options);
  protected readonly covers = this.store.list(() => ({ pageSize: 100 }));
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
    for (const one of this.covers.hasValue()
      ? (this.covers.value()?.items ?? [])
      : []) {
      const key = String(one.product ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + (one.premium?.amount ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
