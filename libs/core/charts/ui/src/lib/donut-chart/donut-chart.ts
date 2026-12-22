import { Component, computed, input } from '@angular/core';
import { ChartSlice, drawPie } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** Parts of a whole, with the total in the middle. Best with six parts or fewer. */
@Component({
  selector: 'core-donut-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class DonutChart extends Chart {
  readonly values = input.required<readonly ChartSlice[]>();
  /** What the total is called. */
  readonly totalLabel = input('');

  protected readonly drawing = computed(() =>
    drawPie(this.values(), this.canvas(), {
      label: this.texts.text(this.totalLabel()),
    }),
  );
}
