import { Component, computed, input } from '@angular/core';
import { Candle, drawCandles } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

/** What a price did in each period: where it started, ended and went. */
@Component({
  selector: 'core-candlestick-chart',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class CandlestickChart extends Chart {
  readonly candles = input.required<readonly Candle[]>();

  protected readonly drawing = computed(() =>
    drawCandles(this.candles(), this.canvas(), {
      open: this.texts.text('Start'),
      high: this.texts.text('High'),
      low: this.texts.text('Low'),
      close: this.texts.text('End'),
    }),
  );
}
