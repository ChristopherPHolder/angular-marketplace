import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BrandStoresStore } from '@marketplace/merchandising/brand-stores/data-access';
import {
  BrandVisitsOptions,
  readBrandVisitsOptions,
} from '../brand-visits-options';

/** Brand pages people follow. */
@Component({
  selector: 'merchandising-brand-visits-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (collections.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No brand pages yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Page"
          valueLabel="Followers"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (collections.error()) {
      <core-error-message
        message="We couldn’t load the collections"
        (retry)="collections.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((collections.hasValue() && !rows().length))`,
  },
})
export class BrandVisitsWidget {
  private readonly widget = injectWidget<BrandVisitsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BrandStoresStore);
  protected readonly options = readBrandVisitsOptions(this.widget.options);
  protected readonly collections = this.store.collections(() => ({
    pageSize: 100,
  }));
  protected readonly rows = computed(() =>
    (this.collections.hasValue()
      ? (this.collections.value()?.items ?? [])
      : []
    ).map((one) => ({ label: one.name, value: one.followers })),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
