import { Component, computed, input } from '@angular/core';
import { ChartSlice, drawTiles } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** Many parts of a whole, each as large as its value. */
@Component({
  selector: 'core-treemap',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class Treemap extends Chart {
  readonly values = input.required<readonly ChartSlice[]>();

  protected readonly drawing = computed(() =>
    drawTiles(this.values(), this.canvas()),
  );
}
