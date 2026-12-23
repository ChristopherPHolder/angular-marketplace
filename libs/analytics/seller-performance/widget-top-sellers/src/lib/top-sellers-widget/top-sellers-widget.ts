import { Component, computed, inject } from '@angular/core';
import { SellerPerformanceStore } from '@marketplace/analytics/seller-performance/data-access';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  TopSellersOptions,
  readTopSellersOptions,
} from '../top-sellers-options';

/** The sellers that are most active. */
@Component({
  selector: 'analytics-top-sellers-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (parts.hasValue()) {
      @if (!entries().length) {
        <ds-empty-state [heading]="'No sellers yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="Seller"
          valueLabel="Active sellers"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (parts.error()) {
      <core-error-message
        message="We couldn’t count this"
        (retry)="parts.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((parts.hasValue() && !entries().length))`,
  },
})
export class TopSellersWidget {
  private readonly widget = injectWidget<TopSellersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SellerPerformanceStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readTopSellersOptions(this.widget.options);
  protected readonly parts = this.store.parts(() =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('number', this.market.configuration().currency),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    (this.parts.hasValue() ? (this.parts.value() ?? []) : [])
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count),
  );
}
