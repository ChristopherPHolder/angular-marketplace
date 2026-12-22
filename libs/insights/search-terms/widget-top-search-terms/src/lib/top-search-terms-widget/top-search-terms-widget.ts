import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { metricFormat, rangeOf, toDay } from '@marketplace/core/reporting/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { SearchTermsStore } from '@marketplace/insights/search-terms/data-access';
import {
  TopSearchTermsOptions,
  readTopSearchTermsOptions,
} from '../top-search-terms-options';
import { TopSearchTermsSkeleton } from '../top-search-terms-skeleton/top-search-terms-skeleton';

/** The words that led people to somebody’s listings. */
@Component({
  selector: 'insights-top-search-terms-widget',
  imports: [
    BreakdownTable,
    EmptyState,
    ErrorMessage,
    TextPipe,
    TopSearchTermsSkeleton,
  ],
  template: `@if (parts.hasValue()) {
      @if (!entries().length) {
        <ds-empty-state
          [heading]="'Nobody has found you by searching yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="Words"
          valueLabel="Searches"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (parts.error()) {
      <core-error-message
        message="We couldn’t count this"
        (retry)="parts.reload()"
      />
    } @else {
      <insights-top-search-terms-skeleton />
    }`,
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
    '[hidden]': `options.whenEmpty === 'hide' && ((parts.hasValue() && !entries().length))`,
  },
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
