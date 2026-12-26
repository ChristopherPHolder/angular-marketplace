import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PricingStore } from '@marketplace/listing/pricing/data-access';
import {
  PriceHistoryOptions,
  readPriceHistoryOptions,
} from '../price-history-options';
import { PriceHistoryPoint } from '../price-history-point';

/** What this listing cost since it is here. */
@Component({
  selector: 'listing-price-history-widget',
  imports: [LineChart, NumberPipe, Stat, StatGroup, TextPipe, WidgetFrame],
  templateUrl: './price-history-widget.html',
  styles: `
    :host {
      display: block;
    }
    ds-stat-group {
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class PriceHistoryWidget {
  private readonly widget = injectWidget<PriceHistoryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PricingStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readPriceHistoryOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([label = '', value = '']): PriceHistoryPoint => ({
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
    { name: 'Price', values: this.points().map(({ value }) => value) },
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
