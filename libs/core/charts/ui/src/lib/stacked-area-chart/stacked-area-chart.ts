import { Component, computed, input } from '@angular/core';
import { ChartSeries, drawLines } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** How parts of a total change over time. */
@Component({
  selector: 'core-stacked-area-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class StackedAreaChart extends Chart {
  readonly categories = input.required<readonly string[]>();
  readonly series = input.required<readonly ChartSeries[]>();

  protected readonly drawing = computed(() =>
    drawLines(
      { categories: this.categories(), series: this.series() },
      this.canvas(),
      'stacked',
    ),
  );
}
