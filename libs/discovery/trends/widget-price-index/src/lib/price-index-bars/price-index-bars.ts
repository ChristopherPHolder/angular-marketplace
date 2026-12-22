import { Component, input } from '@angular/core';
import { BarChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** A bar for each, to compare them one by one. */
@Component({
  selector: 'discovery-price-index-bars',
  imports: [BarChart, TextPipe],
  template: `<core-bar-chart
    [label]="'Usual price' | text"
    [values]="points()"
    [format]="{
      style: 'currency',
      currency: currency(),
      maximumFractionDigits: 0,
    }"
  />`,
})
export class PriceIndexBars {
  readonly points = input.required<readonly ChartSlice[]>();
  readonly currency = input.required<string>();
}
