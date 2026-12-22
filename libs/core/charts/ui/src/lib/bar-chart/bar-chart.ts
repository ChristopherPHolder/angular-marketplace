import { Component, computed, input } from '@angular/core';
import {
  ChartSlice,
  ChartTarget,
  drawColumns,
} from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** One amount per category, standing next to each other. */
@Component({
  selector: 'core-bar-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class BarChart extends Chart {
  readonly values = input.required<readonly ChartSlice[]>();
  readonly targets = input<readonly ChartTarget[]>([]);

  protected readonly drawing = computed(() =>
    drawColumns(
      {
        categories: this.values().map(({ label }) => label),
        series: [
          {
            name: this.label(),
            values: this.values().map(({ value }) => value),
          },
        ],
        targets: this.targets(),
      },
      this.canvas(),
    ),
  );
}
