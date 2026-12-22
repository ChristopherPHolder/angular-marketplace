import { Component, computed, input } from '@angular/core';
import { DayValue, drawCalendar } from '@marketplace/core/charts/util';
import { CHART_TEMPLATE, Chart } from '../chart/chart';
import { ChartDrawing } from '../chart/chart-drawing';

const DATE_PARTS = {
  weekday: { weekday: 'short' },
  month: { month: 'short' },
  day: { dateStyle: 'long' },
} as const;

/** How busy each day was, week by week. */
@Component({
  selector: 'core-calendar-heatmap',
  imports: [ChartDrawing],
  template: CHART_TEMPLATE,
})
export class CalendarHeatmap extends Chart {
  readonly days = input.required<readonly DayValue[]>();
  override readonly height = input(170);

  protected readonly drawing = computed(() =>
    drawCalendar(this.days(), this.canvas(), (date, part) =>
      new Intl.DateTimeFormat(this.texts.language(), {
        timeZone: 'UTC',
        ...DATE_PARTS[part],
      }).format(date),
    ),
  );
}
