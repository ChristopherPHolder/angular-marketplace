import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TodayStore } from '@marketplace/warehouse/today/data-access';
import {
  WarehouseLoadOptions,
  readWarehouseLoadOptions,
} from '../warehouse-load-options';

/** How much work is open, and how far it is. */
@Component({
  selector: 'warehouse-warehouse-load-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (tasks.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state
          [heading]="'There is nothing to do right now' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="State"
          valueLabel="Tasks"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (tasks.error()) {
      <core-error-message
        message="We couldn’t load the tasks"
        (retry)="tasks.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !rows().length))`,
  },
})
export class WarehouseLoadWidget {
  private readonly widget = injectWidget<WarehouseLoadOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  protected readonly options = readWarehouseLoadOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() => {
    const items = this.tasks.hasValue()
      ? (this.tasks.value()?.items ?? [])
      : [];
    const groups = [
      ['open', 'Waiting to be started'],
      ['doing', 'Being done'],
      ['waiting', 'On hold'],
    ] as const;
    return groups
      .map(([value, label]) => ({
        label,
        value: items.filter((one) => one.status === value).length,
      }))
      .filter((row) => row.value > 0);
  });
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
