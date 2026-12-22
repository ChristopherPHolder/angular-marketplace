import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { LandingStore } from '@marketplace/discovery/landing/data-access';
import {
  MarketHighlightsOptions,
  readMarketHighlightsOptions,
} from '../market-highlights-options';

/** How much there is, in a few numbers. */
@Component({
  selector: 'discovery-market-highlights-widget',
  imports: [NumberPipe, Stat, StatGroup, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ds-stat-group divided>
      @for (figure of figures(); track figure.label) {
        <ds-stat
          [label]="figure.label | text"
          [value]="figure.value | number"
        />
      }
    </ds-stat-group>`,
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
  protected readonly options = readMarketHighlightsOptions(this.widget.options);
  private readonly count1 = this.store.count({ status: 'live' });
  private readonly count2 = this.store.count({ status: 'sold' });
  protected readonly figures = computed((): readonly ChartSlice[] => [
    { label: 'Listings', value: this.count1() ?? 0 },
    { label: 'Sold', value: this.count2() ?? 0 },
  ]);
}
