import { Component, computed, input } from '@angular/core';
import {
  ChartSeries,
  ChartTarget,
  drawColumns,
} from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** Several amounts per category, side by side. */
@Component({
  selector: 'core-grouped-bar-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class GroupedBarChart extends Chart {
  readonly categories = input.required<readonly string[]>();
  readonly series = input.required<readonly ChartSeries[]>();
  readonly targets = input<readonly ChartTarget[]>([]);

  protected readonly drawing = computed(() =>
    drawColumns(
      {
        categories: this.categories(),
        series: this.series(),
        targets: this.targets(),
      },
      this.canvas(),
    ),
  );
}
