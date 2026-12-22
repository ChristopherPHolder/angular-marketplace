import { Component, computed, input } from '@angular/core';
import { ChartSlice, drawWaterfall } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** How one number became another, step by step. */
@Component({
  selector: 'core-waterfall-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class WaterfallChart extends Chart {
  readonly changes = input.required<readonly ChartSlice[]>();
  readonly totalLabel = input('Total');

  protected readonly drawing = computed(() =>
    drawWaterfall(this.changes(), this.canvas(), {
      up: this.texts.text('Increase'),
      down: this.texts.text('Decrease'),
      total: this.texts.text(this.totalLabel()),
    }),
  );
}
