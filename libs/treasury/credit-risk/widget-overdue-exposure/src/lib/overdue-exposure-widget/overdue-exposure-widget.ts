import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CreditRiskStore } from '@marketplace/treasury/credit-risk/data-access';
import {
  OverdueExposureOptions,
  readOverdueExposureOptions,
} from '../overdue-exposure-options';

/** What the groups are called. */
const OVERDUE_EXPOSURE_GROUPS: Readonly<Record<string, string>> = {
  prospect: 'Nothing agreed yet',
  active: 'Active',
  paused: 'Quiet for now',
  ended: 'Ended',
};

/** Customers counted by state. */
@Component({
  selector: 'treasury-overdue-exposure-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (companies.hasValue()) {
      @if (!companies.value().items.length) {
        <ds-empty-state
          [heading]="'There are no customers' | text"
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
          partLabel="State"
          valueLabel="Companies"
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
export class OverdueExposureWidget {
  private readonly widget = injectWidget<OverdueExposureOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CreditRiskStore);
  private readonly texts = inject(Texts);
  protected readonly options = readOverdueExposureOptions(this.widget.options);
  protected readonly companies = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.companies.hasValue()
      ? (this.companies.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(OVERDUE_EXPOSURE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
