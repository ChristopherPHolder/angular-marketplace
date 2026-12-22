import { Component, computed, input } from '@angular/core';
import {
  ChartSeries,
  ChartTarget,
  drawLines,
} from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** How something changes over time. One line per series. */
@Component({
  selector: 'core-line-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class LineChart extends Chart {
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
    ),
  );
}
