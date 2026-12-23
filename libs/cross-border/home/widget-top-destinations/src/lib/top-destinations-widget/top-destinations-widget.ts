import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { HomeStore } from '@marketplace/cross-border/home/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  TopDestinationsOptions,
  readTopDestinationsOptions,
} from '../top-destinations-options';

/** Countries with the most on offer. */
@Component({
  selector: 'cross-border-top-destinations-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (markets.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No countries yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Country"
          valueLabel="Listings"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (markets.error()) {
      <core-error-message
        message="We couldn’t load the markets"
        (retry)="markets.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((markets.hasValue() && !rows().length))`,
  },
})
export class TopDestinationsWidget {
  private readonly widget = injectWidget<TopDestinationsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readTopDestinationsOptions(this.widget.options);
  protected readonly markets = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.markets.hasValue() ? (this.markets.value()?.items ?? []) : []).map(
      (one) => ({ label: one.name, value: one.listings }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
