import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierQualityStore } from '@marketplace/purchasing/supplier-quality/data-access';
import {
  SupplierScoreOptions,
  readSupplierScoreOptions,
} from '../supplier-score-options';

/** Who delivers on time most often. */
@Component({
  selector: 'purchasing-supplier-score-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (suppliers.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state
          [heading]="'No supplier has delivered yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Supplier"
          valueLabel="On time in percent"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (suppliers.error()) {
      <core-error-message
        message="We couldn’t load the suppliers"
        (retry)="suppliers.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !rows().length))`,
  },
})
export class SupplierScoreWidget {
  private readonly widget = injectWidget<SupplierScoreOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierQualityStore);
  protected readonly options = readSupplierScoreOptions(this.widget.options);
  protected readonly suppliers = this.store.suppliers(() => ({
    pageSize: 100,
  }));
  protected readonly rows = computed(() =>
    (this.suppliers.hasValue()
      ? (this.suppliers.value()?.items ?? [])
      : []
    ).map((one) => ({ label: one.name, value: one.onTime })),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
