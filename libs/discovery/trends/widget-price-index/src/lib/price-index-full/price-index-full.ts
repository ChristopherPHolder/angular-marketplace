import { Component, computed, input } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** A line, to see where it goes. */
@Component({
  selector: 'discovery-price-index-full',
  imports: [LineChart, TextPipe],
  template: `<core-line-chart
    [label]="'Usual price' | text"
    [categories]="labels()"
    [series]="series()"
    [format]="{
      style: 'currency',
      currency: currency(),
      maximumFractionDigits: 0,
    }"
  />`,
})
export class PriceIndexFull {
  readonly points = input.required<readonly ChartSlice[]>();
  readonly currency = input.required<string>();

  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Usual price', values: this.points().map(({ value }) => value) },
  ]);
}
