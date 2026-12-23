import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UnitsStore } from '@marketplace/organization/units/data-access';
import {
  UnitSpendingOptions,
  readUnitSpendingOptions,
} from '../unit-spending-options';

/** What the groups are called. */
const UNIT_SPENDING_GROUPS: Readonly<Record<string, string>> = {
  health: 'Health',
  education: 'Education',
  hospitality: 'Hotels and food',
  building: 'Building',
  retail: 'Retail',
  office: 'Office',
};

/** What kind of business the units do. */
@Component({
  selector: 'organization-unit-spending-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (companies.hasValue()) {
      @if (!companies.value().items.length) {
        <ds-empty-state [heading]="'No unit is set up' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Industry"
          valueLabel="Units"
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
export class UnitSpendingWidget {
  private readonly widget = injectWidget<UnitSpendingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(UnitsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readUnitSpendingOptions(this.widget.options);
  protected readonly companies = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.companies.hasValue()
      ? (this.companies.value()?.items ?? [])
      : []) {
      const key = String(one.industry ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(UNIT_SPENDING_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
