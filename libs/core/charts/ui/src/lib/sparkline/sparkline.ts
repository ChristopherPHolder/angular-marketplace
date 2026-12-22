import { Component, computed, input } from '@angular/core';
import { drawSparkline } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** The shape of a trend, small enough to stand next to a number. */
@Component({
  selector: 'core-sparkline',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class Sparkline extends Chart {
  readonly values = input.required<readonly (number | null)[]>();
  override readonly height = input(40);

  protected readonly drawing = computed(() =>
    drawSparkline(this.values(), this.canvas()),
  );
}
