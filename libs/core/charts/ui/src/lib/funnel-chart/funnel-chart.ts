import { Component, computed, input } from '@angular/core';
import { ChartSlice, drawFunnel } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** How many are left after each step, compared with the first. */
@Component({
  selector: 'core-funnel-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class FunnelChart extends Chart {
  readonly steps = input.required<readonly ChartSlice[]>();

  protected readonly drawing = computed(() =>
    drawFunnel(this.steps(), this.canvas()),
  );
}
