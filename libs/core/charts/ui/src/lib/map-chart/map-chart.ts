import { Component, computed, input } from '@angular/core';
import { ChartRegion, drawRegions } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** Which places have more of something. The caller brings the borders. */
@Component({
  selector: 'core-map-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class MapChart extends Chart {
  readonly regions = input.required<readonly ChartRegion[]>();
  override readonly height = input(360);

  protected readonly drawing = computed(() =>
    drawRegions(this.regions(), this.canvas()),
  );
}
