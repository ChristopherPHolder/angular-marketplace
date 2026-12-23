import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TargetsStore } from '@marketplace/reporting/targets/data-access';
import { OwnerListOptions, readOwnerListOptions } from '../owner-list-options';

/** Who is responsible for how many. */
@Component({
  selector: 'reporting-owner-list-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (goals.hasValue()) {
      @if (!goals.value().items.length) {
        <ds-empty-state
          [heading]="'No target has an owner' | text"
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
          partLabel="Owner"
          valueLabel="Targets"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (goals.error()) {
      <core-error-message
        message="We couldn’t load the goals"
        (retry)="goals.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((goals.hasValue() && !goals.value().items.length))`,
  },
})
export class OwnerListWidget {
  private readonly widget = injectWidget<OwnerListOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TargetsStore);
  protected readonly options = readOwnerListOptions(this.widget.options);
  protected readonly goals = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.goals.hasValue()
      ? (this.goals.value()?.items ?? [])
      : []) {
      const key = String(one.ownerName ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
