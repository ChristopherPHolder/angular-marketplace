import { Component, computed, input } from '@angular/core';
import { ChartPoint, drawPoints } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** Three numbers at once: two places and a size. */
@Component({
  selector: 'core-bubble-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class BubbleChart extends Chart {
  readonly points = input.required<readonly ChartPoint[]>();
  readonly xLabel = input.required<string>();
  readonly yLabel = input.required<string>();
  readonly sizeLabel = input.required<string>();

  protected readonly drawing = computed(() =>
    drawPoints(this.points(), this.canvas(), {
      x: this.xLabel(),
      y: this.yLabel(),
      size: this.sizeLabel(),
    }),
  );
}
