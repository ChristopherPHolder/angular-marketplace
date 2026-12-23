import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { EmissionsStore } from '@marketplace/sustainability/emissions/data-access';
import {
  YearToDateOptions,
  readYearToDateOptions,
} from '../year-to-date-options';

/** What the groups are called. */
const YEAR_TO_DATE_GROUPS: Readonly<Record<string, string>> = {
  preparing: 'Being prepared',
  sent: 'On its way',
  delayed: 'Delayed',
  'out-for-delivery': 'Arrives today',
  delivered: 'Delivered',
  returned: 'Sent back',
  lost: 'Lost',
  cancelled: 'Cancelled',
};

/** What was shipped, by state. */
@Component({
  selector: 'sustainability-year-to-date-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (shipments.hasValue()) {
      @if (!shipments.value().items.length) {
        <ds-empty-state [heading]="'Nothing was shipped' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Weight"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (shipments.error()) {
      <core-error-message
        message="We couldn’t load the deliveries"
        (retry)="shipments.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class YearToDateWidget {
  private readonly widget = injectWidget<YearToDateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EmissionsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readYearToDateOptions(this.widget.options);
  protected readonly shipments = this.store.shipments(() => ({
    pageSize: 100,
  }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.shipments.hasValue()
      ? (this.shipments.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.weight ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(YEAR_TO_DATE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
