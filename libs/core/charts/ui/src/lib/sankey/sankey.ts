import { Component, computed, input } from '@angular/core';
import { ChartFlow, drawFlow } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** Where people or money come from and where they go. */
@Component({
  selector: 'core-sankey',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class Sankey extends Chart {
  readonly flows = input.required<readonly ChartFlow[]>();
  override readonly height = input(320);

  protected readonly drawing = computed(() =>
    drawFlow(this.flows(), this.canvas()),
  );
}
