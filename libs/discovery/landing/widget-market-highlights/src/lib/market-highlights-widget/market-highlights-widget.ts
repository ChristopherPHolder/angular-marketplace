import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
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
  imports: [NumberPipe, Stat, StatGroup, TextPipe, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      <ds-stat-group divided>
        @for (figure of figures(); track figure.label) {
          <ds-stat
            [label]="figure.label | text"
            [value]="figure.value | number"
          />
        }</ds-stat-group></ng-template
  ></core-widget-frame>`,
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
