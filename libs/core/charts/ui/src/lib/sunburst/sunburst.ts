import { Component, computed, input } from '@angular/core';
import { NestedSlice, drawSunburst } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** Parts of a whole, and around each what it is made of. */
@Component({
  selector: 'core-sunburst',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class Sunburst extends Chart {
  readonly values = input.required<readonly NestedSlice[]>();
  override readonly height = input(320);

  protected readonly drawing = computed(() =>
    drawSunburst(this.values(), this.canvas()),
  );
}
