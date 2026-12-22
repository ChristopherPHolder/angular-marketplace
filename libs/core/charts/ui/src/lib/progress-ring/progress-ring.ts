import { Component, computed, input } from '@angular/core';
import { drawProgressRing } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** How much of something is done. */
@Component({
  selector: 'core-progress-ring',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class ProgressRing extends Chart {
  readonly value = input.required<number>();
  readonly max = input(1);
  override readonly height = input(120);

  protected readonly drawing = computed(() =>
    drawProgressRing({ value: this.value(), max: this.max() }, this.canvas()),
  );
}
