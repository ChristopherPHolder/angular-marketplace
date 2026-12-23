import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReasonsStore } from '@marketplace/returns-center/reasons/data-access';
import { TopReasonOptions, readTopReasonOptions } from '../top-reason-options';

/** Why most things come back. */
@Component({
  selector: 'returns-center-top-reason-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (metrics.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No reasons recorded' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Reason"
          valueLabel="Returns"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (metrics.error()) {
      <core-error-message
        message="We couldn’t load the numbers"
        (retry)="metrics.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((metrics.hasValue() && !rows().length))`,
  },
})
export class TopReasonWidget {
  private readonly widget = injectWidget<TopReasonOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReasonsStore);
  protected readonly options = readTopReasonOptions(this.widget.options);
  protected readonly metrics = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.metrics.hasValue() ? (this.metrics.value()?.items ?? []) : []).map(
      (one) => ({ label: one.label, value: one.value }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
