import { Component, computed, input } from '@angular/core';
import { drawGauge } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** One number on a scale with a known end. */
@Component({
  selector: 'core-gauge',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class Gauge extends Chart {
  readonly value = input.required<number>();
  readonly min = input(0);
  readonly max = input.required<number>();
  override readonly height = input(160);

  protected readonly drawing = computed(() =>
    drawGauge(
      { value: this.value(), min: this.min(), max: this.max() },
      this.canvas(),
    ),
  );
}
