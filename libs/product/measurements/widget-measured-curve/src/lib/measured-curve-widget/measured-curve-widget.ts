import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { MeasurementsStore } from '@marketplace/product/measurements/data-access';
import {
  MeasuredCurveOptions,
  readMeasuredCurveOptions,
} from '../measured-curve-options';
import { MeasuredCurvePoint } from '../measured-curve-point';

/** How it behaves as the load goes up. */
@Component({
  selector: 'product-measured-curve-widget',
  imports: [LineChart, NumberPipe, Stat, StatGroup, TextPipe, WidgetFrame],
  templateUrl: './measured-curve-widget.html',
  styles: `
    :host {
      display: block;
    }
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class MeasuredCurveWidget {
  private readonly widget = injectWidget<MeasuredCurveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MeasurementsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readMeasuredCurveOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([label = '', value = '']): MeasuredCurvePoint => ({
            label,
            value: Number(value),
          }),
        )
      : [],
  );
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.rows().map((row) => ({ label: row.label, value: row.value })),
  );
  protected readonly labels = computed(() =>
    this.points().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    { name: 'Output', values: this.points().map(({ value }) => value) },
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
