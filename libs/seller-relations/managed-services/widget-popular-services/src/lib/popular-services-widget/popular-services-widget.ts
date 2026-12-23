import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ManagedServicesStore } from '@marketplace/seller-relations/managed-services/data-access';
import {
  PopularServicesOptions,
  readPopularServicesOptions,
} from '../popular-services-options';

/** What the groups are called. */
const POPULAR_SERVICES_GROUPS: Readonly<Record<string, string>> = {
  loan: 'Loan',
  insurance: 'Insurance',
  transport: 'Transport',
  inspection: 'Inspection',
  valuation: 'Valuation',
  paperwork: 'Paperwork',
};

/** Which services sellers book most. */
@Component({
  selector: 'seller-relations-popular-services-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (quotes.hasValue()) {
      @if (!quotes.value().items.length) {
        <ds-empty-state
          [heading]="'No service was asked for' | text"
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
          partLabel="Service"
          valueLabel="Requests"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (quotes.error()) {
      <core-error-message
        message="We couldn’t load the quotes"
        (retry)="quotes.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((quotes.hasValue() && !quotes.value().items.length))`,
  },
})
export class PopularServicesWidget {
  private readonly widget = injectWidget<PopularServicesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ManagedServicesStore);
  private readonly texts = inject(Texts);
  protected readonly options = readPopularServicesOptions(this.widget.options);
  protected readonly quotes = this.store.quotes(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.quotes.hasValue()
      ? (this.quotes.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(POPULAR_SERVICES_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
