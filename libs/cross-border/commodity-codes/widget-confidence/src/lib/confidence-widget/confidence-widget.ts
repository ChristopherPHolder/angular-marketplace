import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { CommodityCodesStore } from '@marketplace/cross-border/commodity-codes/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ConfidenceOptions,
  readConfidenceOptions,
} from '../confidence-options';

/** How sure the suggested codes are. */
@Component({
  selector: 'cross-border-confidence-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (items.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No codes suggested' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Item"
          valueLabel="Confidence"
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
export class ConfidenceWidget {
  private readonly widget = injectWidget<ConfidenceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CommodityCodesStore);
  protected readonly options = readConfidenceOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({ pageSize: 100 }));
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
