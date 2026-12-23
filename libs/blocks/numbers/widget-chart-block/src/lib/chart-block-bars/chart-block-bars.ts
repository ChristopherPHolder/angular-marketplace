import { Component, input } from '@angular/core';
import { BarChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** One bar for each, to compare them. */
@Component({
  selector: 'blocks-chart-block-bars',
  imports: [BarChart, TextPipe],
  template: `<core-bar-chart [label]="'Orders' | text" [values]="points()" />`,
})
export class ChartBlockBars {
  readonly points = input.required<readonly ChartSlice[]>();
}
