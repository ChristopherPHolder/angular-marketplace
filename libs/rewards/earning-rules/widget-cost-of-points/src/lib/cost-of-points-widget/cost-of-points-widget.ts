import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { EarningRulesStore } from '@marketplace/rewards/earning-rules/data-access';
import {
  CostOfPointsOptions,
  readCostOfPointsOptions,
} from '../cost-of-points-options';

/** What the rewards cost. */
@Component({
  selector: 'rewards-cost-of-points-widget',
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
  templateUrl: './cost-of-points-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rewards.hasValue() && !rows().length))`,
  },
})
export class CostOfPointsWidget {
  private readonly widget = injectWidget<CostOfPointsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EarningRulesStore);
  protected readonly options = readCostOfPointsOptions(this.widget.options);
  protected readonly rewards = this.store.rewards(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.rewards.hasValue() ? (this.rewards.value()?.items ?? []) : []).map(
      (one) => ({ label: one.title, value: one.points }),
    ),
  );
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.rows().map((row) => ({ label: row.label, value: row.value })),
  );
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Points', values: this.points().map(({ value }) => value) },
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
