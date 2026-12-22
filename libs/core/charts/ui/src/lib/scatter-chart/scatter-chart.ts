import { Component, computed, input } from '@angular/core';
import { ChartPoint, drawPoints } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** Whether two numbers have something to do with each other. */
@Component({
  selector: 'core-scatter-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class ScatterChart extends Chart {
  readonly points = input.required<readonly ChartPoint[]>();
  readonly xLabel = input.required<string>();
  readonly yLabel = input.required<string>();

  protected readonly drawing = computed(() =>
    drawPoints(this.points(), this.canvas(), {
      x: this.xLabel(),
      y: this.yLabel(),
    }),
  );
}
