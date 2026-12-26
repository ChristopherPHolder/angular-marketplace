import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ChartSlice } from '@marketplace/core/charts/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { MeasurementsStore } from '@marketplace/product/measurements/data-access';
import { BenchmarkOptions, readBenchmarkOptions } from '../benchmark-options';
import { BenchmarkPoint } from '../benchmark-point';

/** How it does beside others of its kind. */
@Component({
  selector: 'product-benchmark-widget',
  imports: [BreakdownTable, WidgetFrame],
  templateUrl: './benchmark-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class BenchmarkWidget {
  private readonly widget = injectWidget<BenchmarkOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MeasurementsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readBenchmarkOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([label = '', value = '']): BenchmarkPoint => ({
            label,
            value: Number(value),
          }),
        )
      : [],
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
