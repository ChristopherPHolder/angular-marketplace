import { Component, computed, input } from '@angular/core';
import { SampleGroup, drawBoxes } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** What is normal in each group, and what lies far outside. */
@Component({
  selector: 'core-box-plot',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class BoxPlot extends Chart {
  readonly groups = input.required<readonly SampleGroup[]>();

  protected readonly drawing = computed(() =>
    drawBoxes(this.groups(), this.canvas(), {
      low: this.texts.text('Low'),
      median: this.texts.text('Middle'),
      high: this.texts.text('High'),
    }),
  );
}
