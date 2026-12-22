import { Component, computed, input } from '@angular/core';
import { ChartSlice, drawBars } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** A ranking, with room for long names. */
@Component({
  selector: 'core-horizontal-bar-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class HorizontalBarChart extends Chart {
  readonly values = input.required<readonly ChartSlice[]>();

  protected readonly drawing = computed(() =>
    drawBars(this.values(), this.canvas()),
  );
}
