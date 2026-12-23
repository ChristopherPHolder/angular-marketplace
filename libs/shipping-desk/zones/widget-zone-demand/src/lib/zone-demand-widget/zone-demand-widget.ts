import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ZonesStore } from '@marketplace/shipping-desk/zones/data-access';
import {
  ZoneDemandOptions,
  readZoneDemandOptions,
} from '../zone-demand-options';

/** How many days each zone takes. */
@Component({
  selector: 'shipping-desk-zone-demand-widget',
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
  templateUrl: './zone-demand-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((deliveryAreas.hasValue() && !rows().length))`,
  },
})
export class ZoneDemandWidget {
  private readonly widget = injectWidget<ZoneDemandOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ZonesStore);
  protected readonly options = readZoneDemandOptions(this.widget.options);
  protected readonly deliveryAreas = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.deliveryAreas.hasValue()
      ? (this.deliveryAreas.value()?.items ?? [])
      : []
    ).map((one) => ({ label: one.name, value: one.leadDays })),
  );
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.rows().map((row) => ({ label: row.label, value: row.value })),
  );
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Days', values: this.points().map(({ value }) => value) },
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
