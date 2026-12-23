import { Component, computed, inject, linkedSignal } from '@angular/core';
import { BarChart } from '@marketplace/core/charts/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  AmountPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Change } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SalesStore } from '@marketplace/selling/sales/data-access';
import { inWeeks, salesOver } from '@marketplace/selling/sales/util';
import {
  SalesChartOptions,
  readSalesChartOptions,
} from '../sales-chart-options';

const DAY = 86_400_000;
/** More bars than this can’t be told apart. */
const MOST_BARS = 31;

/** What came in, day by day, next to the same time before. */
@Component({
  selector: 'selling-sales-chart-widget',
  imports: [
    AmountPipe,
    BarChart,
    Change,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  template: `<div class="top">
      @if (!label) {
        <h2>{{ options.title | text }}</h2>
      }
      <ds-segmented-control
        size="small"
        [label]="'How long' | text"
        [(value)]="days"
      >
        @for (one of periods; track one) {
          <ds-segmented-option [value]="one">{{
            +one | amount: 'days'
          }}</ds-segmented-option>
        }
      </ds-segmented-control>
    </div>
    @if (orders.hasValue()) {
      @let sums = period();
      @if (sums.orders || sums.before.orders) {
        <p class="sum">
          <strong>{{ sums.amount | number: format() }}</strong>
          <core-change [value]="sums.amount" [before]="sums.before.amount" />
          <span>{{
            (sums.orders === 1 ? '1 order' : '{count} orders')
              | text: { count: sums.orders }
          }}</span>
        </p>
        <core-bar-chart
          [label]="options.title | text"
          [height]="220"
          [values]="bars()"
          [format]="format()"
        />
      } @else {
        <ds-empty-state
          [heading]="'Nothing sold in this time' | text"
          [level]="3"
        />
      }
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load your sales"
        (retry)="orders.reload()"
      />
    } @else {
      <ds-loading-state like="chart" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
      container-type: inline-size;
    }
    .top,
    .sum {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: calc(var(--space) * 2) calc(var(--space) * 4);
      margin: 0;
    }
    .top {
      justify-content: space-between;
    }
    h2 {
      margin: 0;
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    strong {
      font: 700 1.75rem / 1.2 var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class SalesChartWidget {
  private readonly widget = injectWidget<SalesChartOptions>();
  private readonly market = inject(MarketStore);
  private readonly texts = inject(Texts);
  protected readonly label = this.widget.label;
  protected readonly options = readSalesChartOptions(this.widget.options);

  protected readonly periods: readonly string[] = ['7', '30', '90'];
  protected readonly days = linkedSignal<string>(() => this.options.days);
  private readonly length = computed(() => Number(this.days()));
  private readonly now = new Date();
  /** Twice as long, because the time before is compared with it. */
  protected readonly orders = inject(SalesStore).since(() =>
    new Date(this.now.getTime() - 2 * this.length() * DAY)
      .toISOString()
      .slice(0, 10),
  );
  protected readonly period = computed(() =>
    salesOver(
      this.orders.hasValue() ? this.orders.value() : [],
      this.length(),
      this.now,
    ),
  );
  protected readonly bars = computed(() => {
    const { days } = this.period();
    return (days.length > MOST_BARS ? inWeeks(days) : days).map(
      ({ day, amount }) => ({ label: this.texts.date(day), value: amount }),
    );
  });
  protected readonly format = computed(
    (): Intl.NumberFormatOptions => ({
      style: 'currency',
      currency: this.market.configuration().currency,
      maximumFractionDigits: 0,
    }),
  );
}
