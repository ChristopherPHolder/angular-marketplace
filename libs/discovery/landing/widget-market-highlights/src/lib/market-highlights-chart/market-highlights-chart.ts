import { Component, input } from '@angular/core';
import { BarChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketHighlightsOptions } from '../market-highlights-options';

/** As bars, to see what there is most of. */
@Component({
  selector: 'discovery-market-highlights-chart',
  imports: [BarChart, TextPipe],
  template: `<core-bar-chart
    [label]="options().title | text"
    [values]="figures()"
  />`,
})
export class MarketHighlightsChart {
  readonly options = input.required<MarketHighlightsOptions>();
  readonly figures = input.required<readonly ChartSlice[]>();
}
