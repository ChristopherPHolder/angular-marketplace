import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PriceIndexBars } from '../price-index-bars/price-index-bars';
import { PriceIndexCompact } from '../price-index-compact/price-index-compact';
import { PriceIndexFigures } from '../price-index-figures/price-index-figures';
import { PriceIndexFull } from '../price-index-full/price-index-full';
import {
  PriceIndexOptions,
  readPriceIndexOptions,
} from '../price-index-options';
import { PriceIndexSkeleton } from '../price-index-skeleton/price-index-skeleton';
import { PriceIndexTable } from '../price-index-table/price-index-table';

/** How prices in this market moved, for people who can wait. */
@Component({
  selector: 'discovery-price-index-widget',
  imports: [
    PriceIndexBars,
    PriceIndexCompact,
    PriceIndexFigures,
    PriceIndexFull,
    PriceIndexSkeleton,
    PriceIndexTable,
    TextPipe,
  ],
  templateUrl: './price-index-widget.html',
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
})
export class PriceIndexWidget {
  private readonly widget = injectWidget<PriceIndexOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readPriceIndexOptions(this.widget.options);
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly points = computed((): readonly ChartSlice[] =>
    this.options.rows.map((row) => ({ label: row.label, value: row.value })),
  );
}
