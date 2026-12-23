import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DataSourcesStore } from '@marketplace/reporting/data-sources/data-access';
import { RowCountsOptions, readRowCountsOptions } from '../row-counts-options';

/** How much each source holds. */
@Component({
  selector: 'reporting-row-counts-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (sourceConnections.hasValue()) {
      @if (!sourceConnections.value().items.length) {
        <ds-empty-state
          [heading]="'No source is connected' | text"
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
          partLabel="Source"
          valueLabel="Rows"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (sourceConnections.error()) {
      <core-error-message
        message="We couldn’t load the connected sources"
        (retry)="sourceConnections.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sourceConnections.hasValue() && !sourceConnections.value().items.length))`,
  },
})
export class RowCountsWidget {
  private readonly widget = injectWidget<RowCountsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DataSourcesStore);
  protected readonly options = readRowCountsOptions(this.widget.options);
  protected readonly sourceConnections = this.store.list(() => ({
    pageSize: 100,
  }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.sourceConnections.hasValue()
      ? (this.sourceConnections.value()?.items ?? [])
      : []) {
      const key = String(one.name ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + (one.items ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
