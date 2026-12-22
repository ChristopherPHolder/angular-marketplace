import { Component, computed, input } from '@angular/core';
import {
  ChartSeries,
  ChartTarget,
  drawLines,
} from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** A line with its surface filled, for amounts that start at zero. */
@Component({
  selector: 'core-area-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class AreaChart extends Chart {
  readonly categories = input.required<readonly string[]>();
  readonly series = input.required<readonly ChartSeries[]>();
  readonly targets = input<readonly ChartTarget[]>([]);

  protected readonly drawing = computed(() =>
    drawLines(
      {
        categories: this.categories(),
        series: this.series(),
        targets: this.targets(),
      },
      this.canvas(),
      'area',
    ),
  );
}
