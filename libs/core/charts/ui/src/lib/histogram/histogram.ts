import { Component, computed, input } from '@angular/core';
import { drawHistogram } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** How often values of each size occur. */
@Component({
  selector: 'core-histogram',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class Histogram extends Chart {
  readonly values = input.required<readonly number[]>();
  /** About how many bars, because their limits are round numbers. */
  readonly bins = input(10);

  protected readonly drawing = computed(() =>
    drawHistogram(this.values(), this.canvas(), this.bins()),
  );
}
