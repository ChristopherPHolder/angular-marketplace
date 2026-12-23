import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CategoryCurationStore } from '@marketplace/merchandising/category-curation/data-access';
import {
  ConversionByRankOptions,
  readConversionByRankOptions,
} from '../conversion-by-rank-options';

/** How many listings stand at each place of the menu. */
@Component({
  selector: 'merchandising-conversion-by-rank-widget',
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
  templateUrl: './conversion-by-rank-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !rows().length))`,
  },
})
export class ConversionByRankWidget {
  private readonly widget = injectWidget<ConversionByRankOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CategoryCurationStore);
  protected readonly options = readConversionByRankOptions(this.widget.options);
  protected readonly categories = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.categories.hasValue()
      ? (this.categories.value()?.items ?? [])
      : []
    ).map((one) => ({ label: one.name, value: one.listings })),
  );
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.rows().map((row) => ({ label: row.label, value: row.value })),
  );
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Listings', values: this.points().map(({ value }) => value) },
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
