import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SegmentsStore } from '@marketplace/customers/segments/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SegmentSizeOptions,
  readSegmentSizeOptions,
} from '../segment-size-options';

/** How many people each segment holds. */
@Component({
  selector: 'customers-segment-size-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (segments.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state
          [heading]="'There are no segments yet' | text"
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
          partLabel="Segment"
          valueLabel="People"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (segments.error()) {
      <core-error-message
        message="We couldn’t load the segments"
        (retry)="segments.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((segments.hasValue() && !rows().length))`,
  },
})
export class SegmentSizeWidget {
  private readonly widget = injectWidget<SegmentSizeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SegmentsStore);
  protected readonly options = readSegmentSizeOptions(this.widget.options);
  protected readonly segments = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.segments.hasValue() ? (this.segments.value()?.items ?? []) : []).map(
      (one) => ({ label: one.name, value: one.size }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
