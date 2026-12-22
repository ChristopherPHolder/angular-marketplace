import { Component, computed, input } from '@angular/core';
import { GridData, drawGrid } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** How many of each group came back, period after period. */
@Component({
  selector: 'core-cohort-grid',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class CohortGrid extends Chart {
  readonly grid = input.required<GridData>();

  protected readonly drawing = computed(() =>
    drawGrid(this.grid(), this.canvas(), true),
  );
}
