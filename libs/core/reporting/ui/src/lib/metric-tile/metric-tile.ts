import { Component, booleanAttribute, input } from '@angular/core';
import { Sparkline } from '@marketplace/core/charts/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { ComparedWith, MetricReport } from '@marketplace/core/reporting/util';
import { Change } from '../change/change';

const VERSUS: Readonly<Record<ComparedWith, string>> = {
  before: 'vs. the period before',
  'last-year': 'vs. last year',
  similar: 'vs. shops like yours',
};

/** One number, how it changed and the shape of its trend. */
@Component({
  selector: 'core-metric-tile',
  imports: [Change, NumberPipe, Sparkline, TextPipe],
  template: `
    <h3>{{ label() | text }}</h3>
    @if (report()?.isUnknown) {
      <p class="value" aria-hidden="true">–</p>
      <p class="muted">{{ 'Nobody counts this here yet' | text }}</p>
      <div class="room"></div>
    } @else if (report(); as report) {
      <p class="value">{{ report.value | number: format() }}</p>
      <p>
        <core-change
          [value]="report.value"
          [before]="report.before"
          [lessIsBetter]="lessIsBetter()"
        />
        <span class="muted">{{ versus[comparedWith()] | text }}</span>
      </p>
      <core-sparkline
        [label]="label() | text"
        [values]="report.days"
        [format]="format()"
      />
    } @else {
      <p class="value" aria-hidden="true">–</p>
      <p class="muted">
        {{ (hasFailed() ? 'We couldn’t count this' : 'Loading…') | text }}
      </p>
      <div class="room"></div>
    }
  `,
  styleUrl: './metric-tile.scss',
  host: { '[attr.aria-busy]': '!report() && !hasFailed()' },
})
export class MetricTile {
  readonly label = input.required<string>();
  /** Nothing yet means it is loading, unless it failed. */
  readonly report = input.required<MetricReport | undefined>();
  readonly format = input<Intl.NumberFormatOptions>({});
  readonly lessIsBetter = input(false, { transform: booleanAttribute });
  readonly hasFailed = input(false, { transform: booleanAttribute });
  readonly comparedWith = input<ComparedWith>('before');

  protected readonly versus = VERSUS;
}
