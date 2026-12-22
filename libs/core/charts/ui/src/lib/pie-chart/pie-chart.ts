import { Component, computed, input } from '@angular/core';
import { ChartSlice, drawPie } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** Parts of a whole. Best with six parts or fewer. */
@Component({
  selector: 'core-pie-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class PieChart extends Chart {
  readonly values = input.required<readonly ChartSlice[]>();

  protected readonly drawing = computed(() =>
    drawPie(this.values(), this.canvas()),
  );
}
