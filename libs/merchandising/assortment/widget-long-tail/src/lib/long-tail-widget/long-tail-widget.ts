import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AssortmentStore } from '@marketplace/merchandising/assortment/data-access';
import { LongTailOptions, readLongTailOptions } from '../long-tail-options';

/** Items with the thinnest description. */
@Component({
  selector: 'merchandising-long-tail-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (items.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No items yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Item"
          valueLabel="Complete"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (items.error()) {
      <core-error-message
        message="We couldn’t load the items"
        (retry)="items.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !rows().length))`,
  },
})
export class LongTailWidget {
  private readonly widget = injectWidget<LongTailOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AssortmentStore);
  protected readonly options = readLongTailOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.items.hasValue() ? (this.items.value()?.items ?? []) : []).map(
      (one) => ({ label: one.name, value: one.completeness }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
