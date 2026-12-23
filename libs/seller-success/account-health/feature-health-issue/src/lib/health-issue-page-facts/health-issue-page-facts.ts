import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import {
  METRIC_GOOD_WHEN_OPTIONS,
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  METRIC_UNIT_OPTIONS,
  Metric,
} from '@marketplace/entities/metric/model';

/** What helps to decide, without what the page says anyway. */
@Component({
  selector: 'seller-success-health-issue-page-facts',
  imports: [ChoicePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './health-issue-page-facts.html',
  styles: `
    :host {
      display: block;
    }
    :host(:not(:first-child)) {
      margin-block-start: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      column-gap: calc(var(--space) * 8);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      min-inline-size: 0;
      margin: 0;
      overflow-wrap: anywhere;
      text-align: end;
    }
  `,
})
export class HealthIssuePageFacts {
  readonly metric = input.required<Metric>();
  protected readonly groupOptions = METRIC_GROUP_OPTIONS;
  protected readonly unitOptions = METRIC_UNIT_OPTIONS;
  protected readonly periodOptions = METRIC_PERIOD_OPTIONS;
  protected readonly goodWhenOptions = METRIC_GOOD_WHEN_OPTIONS;
}
