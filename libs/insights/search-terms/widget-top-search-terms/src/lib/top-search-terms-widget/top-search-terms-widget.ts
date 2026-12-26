import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SearchTermsStore } from '@marketplace/insights/search-terms/data-access';
import {
  TopSearchTermsOptions,
  readTopSearchTermsOptions,
} from '../top-search-terms-options';

/** The words that led people to somebody’s listings. */
@Component({
  selector: 'insights-top-search-terms-widget',
  imports: [BreakdownTable, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="parts"
      [heading]="label ? '' : options.title"
      [isEmpty]="!entries().length"
      empty="Nobody has found you by searching yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t count this"
      like="list"
    >
      <ng-template>
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="Words"
          valueLabel="Searches"
          [parts]="entries()"
          [format]="format()"
        />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class TopSearchTermsWidget {
  private readonly widget = injectWidget<TopSearchTermsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SearchTermsStore);
  private readonly market = inject(MarketStore);
  protected readonly options = readTopSearchTermsOptions(this.widget.options);
  protected readonly parts = this.store.parts(() =>
    rangeOf(this.options.period, toDay(new Date())),
  );
  protected readonly format = computed(() =>
    metricFormat('number', this.market.configuration().currency),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    (this.parts.hasValue() ? (this.parts.value() ?? []) : [])
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count),
  );
}
