import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { RestrictionsStore } from '@marketplace/cross-border/restrictions/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  AffectedListingsOptions,
  readAffectedListingsOptions,
} from '../affected-listings-options';

/** Categories with the most to check. */
@Component({
  selector: 'cross-border-affected-listings-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (categories.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'Nothing is affected' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Category"
          valueLabel="Listings"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (categories.error()) {
      <core-error-message
        message="We couldn’t load the categories"
        (retry)="categories.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !rows().length))`,
  },
})
export class AffectedListingsWidget {
  private readonly widget = injectWidget<AffectedListingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RestrictionsStore);
  protected readonly options = readAffectedListingsOptions(this.widget.options);
  protected readonly categories = this.store.categories(() => ({
    pageSize: 100,
  }));
  protected readonly rows = computed(() =>
    (this.categories.hasValue()
      ? (this.categories.value()?.items ?? [])
      : []
    ).map((one) => ({ label: one.name, value: one.listings })),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
