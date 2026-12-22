import { Component, computed, input } from '@angular/core';
import { ChartSeries, drawRadar } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** The profile of something on several scales with the same unit. */
@Component({
  selector: 'core-radar-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class RadarChart extends Chart {
  readonly categories = input.required<readonly string[]>();
  readonly series = input.required<readonly ChartSeries[]>();

  protected readonly drawing = computed(() =>
    drawRadar(
      { categories: this.categories(), series: this.series() },
      this.canvas(),
    ),
  );
}
