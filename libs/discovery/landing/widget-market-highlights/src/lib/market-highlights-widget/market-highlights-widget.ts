import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LandingStore } from '@marketplace/discovery/landing/data-access';
import { MarketHighlightsChart } from '../market-highlights-chart/market-highlights-chart';
import { MarketHighlightsCompact } from '../market-highlights-compact/market-highlights-compact';
import { MarketHighlightsComparison } from '../market-highlights-comparison/market-highlights-comparison';
import { MarketHighlightsFull } from '../market-highlights-full/market-highlights-full';
import {
  MarketHighlightsOptions,
  readMarketHighlightsOptions,
} from '../market-highlights-options';
import { MarketHighlightsSkeleton } from '../market-highlights-skeleton/market-highlights-skeleton';
import { MarketHighlightsTile } from '../market-highlights-tile/market-highlights-tile';

/** How much there is, in a few numbers. */
@Component({
  selector: 'discovery-market-highlights-widget',
  imports: [
    MarketHighlightsChart,
    MarketHighlightsCompact,
    MarketHighlightsComparison,
    MarketHighlightsFull,
    MarketHighlightsSkeleton,
    MarketHighlightsTile,
    TextPipe,
  ],
  templateUrl: './market-highlights-widget.html',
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
export class MarketHighlightsWidget {
  private readonly widget = injectWidget<MarketHighlightsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LandingStore);
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readMarketHighlightsOptions(this.widget.options);
  private readonly count1 = this.store.count({ status: 'live' });
  private readonly count2 = this.store.count({ status: 'sold' });
  protected readonly figures = computed((): readonly ChartSlice[] => [
    { label: 'Listings', value: this.count1() ?? 0 },
    { label: 'Sold', value: this.count2() ?? 0 },
  ]);
}
