import { Component, computed, input } from '@angular/core';
import { drawBullet } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** One number against its target, on a scale from poor to good. */
@Component({
  selector: 'core-bullet-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class BulletChart extends Chart {
  readonly value = input.required<number>();
  readonly target = input.required<number>();
  /** Where "poor" and "fair" end, and the end of the scale. */
  readonly ranges = input<readonly number[]>([]);
  override readonly height = input(32);

  protected readonly drawing = computed(() =>
    drawBullet(
      { value: this.value(), target: this.target(), ranges: this.ranges() },
      this.canvas(),
      {
        value: this.texts.text('Now'),
        target: this.texts.text('Target'),
      },
    ),
  );
}
