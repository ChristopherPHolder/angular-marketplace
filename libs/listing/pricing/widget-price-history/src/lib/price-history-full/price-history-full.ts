import { Component, computed, input } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** A line, to see where it goes. */
@Component({
  selector: 'listing-price-history-full',
  imports: [LineChart, TextPipe],
  template: `<core-line-chart
    [label]="'Price' | text"
    [categories]="labels()"
    [series]="series()"
    [format]="{
      style: 'currency',
      currency: currency(),
      maximumFractionDigits: 0,
    }"
  />`,
})
export class PriceHistoryFull {
  readonly points = input.required<readonly ChartSlice[]>();
  readonly currency = input.required<string>();

  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Price', values: this.points().map(({ value }) => value) },
  ]);
}
