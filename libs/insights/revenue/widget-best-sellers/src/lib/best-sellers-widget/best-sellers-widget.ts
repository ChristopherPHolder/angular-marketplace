import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { RevenueStore } from '@marketplace/insights/revenue/data-access';
import {
  BestSellersOptions,
  readBestSellersOptions,
} from '../best-sellers-options';
import { BestSellersSkeleton } from '../best-sellers-skeleton/best-sellers-skeleton';

/** The listings that brought in most. */
@Component({
  selector: 'insights-best-sellers-widget',
  imports: [
    BestSellersSkeleton,
    BreakdownTable,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  template: `@if (parts.hasValue()) {
      @if (!entries().length) {
        <ds-empty-state
          [heading]="'Nothing was sold on these days' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="Listing"
          valueLabel="Revenue"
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
      <insights-best-sellers-skeleton />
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
export class BestSellersWidget {
  private readonly widget = injectWidget<BestSellersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RevenueStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readBestSellersOptions(this.widget.options);
  protected readonly parts = this.store.parts(() =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('money', this.market.configuration().currency),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    (this.parts.hasValue() ? (this.parts.value() ?? []) : [])
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count),
  );
}
