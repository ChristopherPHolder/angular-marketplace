import { Component, computed, input } from '@angular/core';
import { GridData, drawGrid } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** A value for every combination of two things, such as weekday and hour. */
@Component({
  selector: 'core-heatmap',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class Heatmap extends Chart {
  readonly grid = input.required<GridData>();

  protected readonly drawing = computed(() =>
    drawGrid(this.grid(), this.canvas()),
  );
}
