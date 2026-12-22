import { Component, input } from '@angular/core';
import { BarChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** A bar for each, to compare them one by one. */
@Component({
  selector: 'listing-price-history-bars',
  imports: [BarChart, TextPipe],
  template: `<core-bar-chart
    [label]="'Price' | text"
    [values]="points()"
    [format]="{
      style: 'currency',
      currency: currency(),
      maximumFractionDigits: 0,
    }"
  />`,
})
export class PriceHistoryBars {
  readonly points = input.required<readonly ChartSlice[]>();
  readonly currency = input.required<string>();
}
