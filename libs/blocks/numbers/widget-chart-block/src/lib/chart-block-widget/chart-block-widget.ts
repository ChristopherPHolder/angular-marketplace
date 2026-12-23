import { Component, computed } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ChartBlockBars } from '../chart-block-bars/chart-block-bars';
import { ChartBlockDonut } from '../chart-block-donut/chart-block-donut';
import { ChartBlockLine } from '../chart-block-line/chart-block-line';
import {
  ChartBlockOptions,
  readChartBlockOptions,
} from '../chart-block-options';

/** Numbers the market wants to show, as a picture. */
@Component({
  selector: 'blocks-chart-block-widget',
  imports: [ChartBlockBars, ChartBlockDonut, ChartBlockLine, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @switch (design) {
      @case ('bars') {
        <blocks-chart-block-bars [points]="points()" />
      }
      @case ('donut') {
        <blocks-chart-block-donut [points]="points()" />
      }
      @default {
        <blocks-chart-block-line [points]="points()" />
      }
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class ChartBlockWidget {
  private readonly widget = injectWidget<ChartBlockOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'line';
  protected readonly options = readChartBlockOptions(this.widget.options);
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.options.rows.map((row) => ({ label: row.label, value: row.value })),
  );
}
