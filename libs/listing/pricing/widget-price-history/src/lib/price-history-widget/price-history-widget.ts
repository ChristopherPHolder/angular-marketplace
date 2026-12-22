import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { PricingStore } from '@marketplace/listing/pricing/data-access';
import { PriceHistoryBars } from '../price-history-bars/price-history-bars';
import { PriceHistoryCompact } from '../price-history-compact/price-history-compact';
import { PriceHistoryFigures } from '../price-history-figures/price-history-figures';
import { PriceHistoryFull } from '../price-history-full/price-history-full';
import {
  PriceHistoryOptions,
  readPriceHistoryOptions,
} from '../price-history-options';
import { PriceHistoryPoint } from '../price-history-point';
import { PriceHistorySkeleton } from '../price-history-skeleton/price-history-skeleton';
import { PriceHistoryTable } from '../price-history-table/price-history-table';

/** What this listing cost since it is here. */
@Component({
  selector: 'listing-price-history-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    PriceHistoryBars,
    PriceHistoryCompact,
    PriceHistoryFigures,
    PriceHistoryFull,
    PriceHistorySkeleton,
    PriceHistoryTable,
    TextPipe,
  ],
  templateUrl: './price-history-widget.html',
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class PriceHistoryWidget {
  private readonly widget = injectWidget<PriceHistoryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PricingStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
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
}
