import { Component, computed, inject } from '@angular/core';
import { Score } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Metric } from '@marketplace/entities/metric/model';
import { SummaryStore } from '@marketplace/insights/summary/data-access';
import {
  PerformanceScoreOptions,
  readPerformanceScoreOptions,
} from '../performance-score-options';
import { PerformanceScorePart } from '../performance-score-part';
import { PerformanceScoreSkeleton } from '../performance-score-skeleton/performance-score-skeleton';

/** How much of the goal is reached, in percent. Some numbers are better when they are low. */
const reached = ({ value, target = 0, goodWhen }: Metric) =>
  Math.min(
    100,
    Math.round(
      (goodWhen === 'down' ? target / Math.max(value, 1) : value / target) *
        100,
    ),
  );

/** How well a seller does what they set out to do, in one number. */
@Component({
  selector: 'insights-performance-score-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    PerformanceScoreSkeleton,
    Score,
    TextPipe,
  ],
  template: `@if (metrics.hasValue()) {
      @if (!parts().length) {
        <ds-empty-state
          [heading]="
            'Set a goal for one of your numbers, and see here how close you are'
              | text
          "
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-score
          [label]="options.title | text"
          [score]="score()"
          [verdict]="verdict()"
          [parts]="parts()"
        />
      }
    } @else if (metrics.error()) {
      <core-error-message
        message="We couldn’t load the numbers"
        (retry)="metrics.reload()"
      />
    } @else {
      <insights-performance-score-skeleton />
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((metrics.hasValue() && !parts().length))`,
  },
})
export class PerformanceScoreWidget {
  private readonly widget = injectWidget<PerformanceScoreOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SummaryStore);
  protected readonly options = readPerformanceScoreOptions(this.widget.options);
  protected readonly metrics = this.store.list(() => ({ pageSize: 50 }));
  protected readonly parts = computed((): readonly PerformanceScorePart[] => {
    const metrics = this.metrics.hasValue()
      ? (this.metrics.value()?.items ?? [])
      : [];
    return metrics
      .filter(({ target }) => target)
      .map((metric) => ({
        name: metric.label,
        share: reached(metric),
        text: metric.explanation,
      }));
  });
  protected readonly score = computed(() => {
    const parts = this.parts();
    return Math.round(
      parts.reduce((sum, { share }) => sum + share, 0) / (parts.length || 1),
    );
  });
  protected readonly verdict = computed(() =>
    this.score() >= 75
      ? 'You are doing very well'
      : this.score() >= 50
        ? 'You are on a good way'
        : 'There is room to grow',
  );
}
