import { Component, booleanAttribute, input } from '@angular/core';
import { Sparkline } from '@marketplace/core/charts/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MetricReport } from '@marketplace/core/reporting/util';
import { Change } from '../change/change';

/** One number, how it changed and the shape of its trend. */
@Component({
  selector: 'core-metric-tile',
  imports: [Change, NumberPipe, Sparkline, TextPipe],
  template: `
    <h3>{{ label() | text }}</h3>
    @if (report(); as report) {
      <p class="value">{{ report.value | number: format() }}</p>
      <p>
        <core-change
          [value]="report.value"
          [before]="report.before"
          [lessIsBetter]="lessIsBetter()"
        />
        <span class="muted">{{ 'vs. the period before' | text }}</span>
      </p>
      <core-sparkline
        [label]="label() | text"
        [values]="report.days"
        [format]="format()"
      />
    } @else {
      <p class="value" aria-hidden="true">–</p>
      <p class="muted">{{ 'Loading…' | text }}</p>
      <div class="room"></div>
    }
  `,
  styleUrl: './metric-tile.scss',
  host: { '[attr.aria-busy]': '!report()' },
})
export class MetricTile {
  readonly label = input.required<string>();
  /** Nothing yet means it is loading. */
  readonly report = input.required<MetricReport | undefined>();
  readonly format = input<Intl.NumberFormatOptions>({});
  readonly lessIsBetter = input(false, { transform: booleanAttribute });
}
