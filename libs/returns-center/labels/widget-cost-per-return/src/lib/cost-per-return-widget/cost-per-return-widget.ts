import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LabelsStore } from '@marketplace/returns-center/labels/data-access';
import {
  CostPerReturnOptions,
  readCostPerReturnOptions,
} from '../cost-per-return-options';

/** How reliably each carrier brings parcels back. */
@Component({
  selector: 'returns-center-cost-per-return-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (carriers.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No carriers yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Carrier"
          valueLabel="On time"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (carriers.error()) {
      <core-error-message
        message="We couldn’t load the carriers"
        (retry)="carriers.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((carriers.hasValue() && !rows().length))`,
  },
})
export class CostPerReturnWidget {
  private readonly widget = injectWidget<CostPerReturnOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LabelsStore);
  protected readonly options = readCostPerReturnOptions(this.widget.options);
  protected readonly carriers = this.store.carriers(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.carriers.hasValue() ? (this.carriers.value()?.items ?? []) : []).map(
      (one) => ({ label: one.name, value: one.onTime }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
