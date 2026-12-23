import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TerritoriesStore } from '@marketplace/quoting/territories/data-access';
import {
  AccountCountOptions,
  readAccountCountOptions,
} from '../account-count-options';

/** Where the customers are. */
@Component({
  selector: 'quoting-account-count-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (companies.hasValue()) {
      @if (!companies.value().items.length) {
        <ds-empty-state
          [heading]="'There are no accounts' | text"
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
          partLabel="City"
          valueLabel="Accounts"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (companies.error()) {
      <core-error-message
        message="We couldn’t load the companies"
        (retry)="companies.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class AccountCountWidget {
  private readonly widget = injectWidget<AccountCountOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TerritoriesStore);
  protected readonly options = readAccountCountOptions(this.widget.options);
  protected readonly companies = this.store.companies(() => ({
    pageSize: 100,
  }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.companies.hasValue()
      ? (this.companies.value()?.items ?? [])
      : []) {
      const key = String(one.city ?? '–');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({ label: key, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
