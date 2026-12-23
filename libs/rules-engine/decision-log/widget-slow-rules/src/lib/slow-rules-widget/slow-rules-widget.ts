import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { DecisionLogStore } from '@marketplace/rules-engine/decision-log/data-access';
import { SlowRulesOptions, readSlowRulesOptions } from '../slow-rules-options';

/** How many lines each report reads. */
@Component({
  selector: 'rules-engine-slow-rules-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LineChart,
    LoadingState,
    NumberPipe,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './slow-rules-widget.html',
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
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((reports.hasValue() && !rows().length))`,
  },
})
export class SlowRulesWidget {
  private readonly widget = injectWidget<SlowRulesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DecisionLogStore);
  protected readonly options = readSlowRulesOptions(this.widget.options);
  protected readonly reports = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.reports.hasValue() ? (this.reports.value()?.items ?? []) : []).map(
      (one) => ({ label: one.title, value: one.rows }),
    ),
  );
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.rows().map((row) => ({ label: row.label, value: row.value })),
  );
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Lines', values: this.points().map(({ value }) => value) },
  ]);
  protected readonly figures = computed(() => {
    const points = this.points().toSorted(
      (one, other) => one.value - other.value,
    );
    const [lowest] = points;
    const highest = points.at(-1);
    return lowest && highest && lowest.value !== highest.value
      ? [
          { name: 'Lowest', ...lowest },
          { name: 'Highest', ...highest },
        ]
      : [];
  });
}
