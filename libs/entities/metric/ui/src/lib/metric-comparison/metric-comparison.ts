import { Component, computed, input, signal } from '@angular/core';
import {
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MetricTitlePipe } from '../metric-title-pipe';

/** Up to four numbers next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-metric-comparison',
  imports: [DatePipe, MarketLink, MetricTitlePipe, NumberPipe, TextPipe],
  templateUrl: './metric-comparison.html',
  styleUrl: './metric-comparison.scss',
})
export class MetricComparison {
  readonly metrics = input.required<readonly Metric[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.metrics()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.metrics().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    value: [...this.compared()].sort(
      (a, b) => (b.value ?? 0) - (a.value ?? 0),
    )[0]?.id,
    before: [...this.compared()].sort(
      (a, b) => (b.before ?? 0) - (a.before ?? 0),
    )[0]?.id,
    target: [...this.compared()].sort(
      (a, b) => (b.target ?? 0) - (a.target ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Metric): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly METRIC_GROUP_OPTIONS = METRIC_GROUP_OPTIONS;
  protected readonly METRIC_UNIT_OPTIONS = METRIC_UNIT_OPTIONS;
  protected readonly METRIC_PERIOD_OPTIONS = METRIC_PERIOD_OPTIONS;
  protected readonly METRIC_GOOD_WHEN_OPTIONS = METRIC_GOOD_WHEN_OPTIONS;
}
