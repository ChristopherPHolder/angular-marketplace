import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { CustomersStore } from '@marketplace/insights/customers/data-access';
import { BuyerMapOptions, readBuyerMapOptions } from '../buyer-map-options';
import { BuyerMapSkeleton } from '../buyer-map-skeleton/buyer-map-skeleton';

/** The countries most buyers come from. */
@Component({
  selector: 'insights-buyer-map-widget',
  imports: [
    BreakdownTable,
    BuyerMapSkeleton,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  template: `@if (parts.hasValue()) {
      @if (!entries().length) {
        <ds-empty-state
          [heading]="'Nobody has bought anything on these days' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="Country"
          valueLabel="Buyers"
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
      <insights-buyer-map-skeleton />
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
export class BuyerMapWidget {
  private readonly widget = injectWidget<BuyerMapOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CustomersStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readBuyerMapOptions(this.widget.options);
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
