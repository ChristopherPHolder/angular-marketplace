import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProductsStore } from '@marketplace/insurance/products/data-access';
import {
  AttachRateOptions,
  readAttachRateOptions,
} from '../attach-rate-options';

/** Plans by number of holders. */
@Component({
  selector: 'insurance-attach-rate-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (plans.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No plans yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Cover"
          valueLabel="Holders"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (plans.error()) {
      <core-error-message
        message="We couldn’t load the plans"
        (retry)="plans.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !rows().length))`,
  },
})
export class AttachRateWidget {
  private readonly widget = injectWidget<AttachRateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProductsStore);
  protected readonly options = readAttachRateOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.plans.hasValue() ? (this.plans.value()?.items ?? []) : []).map(
      (one) => ({ label: one.name, value: one.subscribers }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
