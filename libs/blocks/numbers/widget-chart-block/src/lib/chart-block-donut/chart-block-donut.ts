import { Component, input } from '@angular/core';
import { DonutChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Parts of a whole. */
@Component({
  selector: 'blocks-chart-block-donut',
  imports: [DonutChart, TextPipe],
  template: `<core-donut-chart
    [label]="'Orders' | text"
    [values]="points()"
  />`,
})
export class ChartBlockDonut {
  readonly points = input.required<readonly ChartSlice[]>();
}
