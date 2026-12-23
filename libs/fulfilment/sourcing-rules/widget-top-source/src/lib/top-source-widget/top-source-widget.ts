import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SourcingRulesStore } from '@marketplace/fulfilment/sourcing-rules/data-access';
import { TopSourceOptions, readTopSourceOptions } from '../top-source-options';

/** Places that can ship the most. */
@Component({
  selector: 'fulfilment-top-source-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (stores.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No places yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Place"
          valueLabel="Square metres"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (stores.error()) {
      <core-error-message
        message="We couldn’t load the stores"
        (retry)="stores.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stores.hasValue() && !rows().length))`,
  },
})
export class TopSourceWidget {
  private readonly widget = injectWidget<TopSourceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SourcingRulesStore);
  protected readonly options = readTopSourceOptions(this.widget.options);
  protected readonly stores = this.store.stores(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.stores.hasValue() ? (this.stores.value()?.items ?? []) : []).map(
      (one) => ({ label: one.name, value: one.area }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
