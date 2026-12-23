import { Component, computed, inject } from '@angular/core';
import { SpendingStore } from '@marketplace/business/spending/data-access';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SpendingByTeamOptions,
  readSpendingByTeamOptions,
} from '../spending-by-team-options';

/** Which team spent how much. */
@Component({
  selector: 'business-spending-by-team-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (metrics.hasValue()) {
      @if (!metrics.value().items.length) {
        <ds-empty-state
          [heading]="'No team has spent anything yet' | text"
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
          partLabel="Team"
          valueLabel="Spent"
          [parts]="entries()"
          [format]="format()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((metrics.hasValue() && !metrics.value().items.length))`,
  },
})
export class SpendingByTeamWidget {
  private readonly widget = injectWidget<SpendingByTeamOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SpendingStore);
  protected readonly options = readSpendingByTeamOptions(this.widget.options);
  protected readonly metrics = this.store.metrics(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.metrics.hasValue()
      ? (this.metrics.value()?.items ?? [])
      : []) {
      const key = String(one.label ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + (one.value ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
