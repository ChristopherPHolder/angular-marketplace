import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InvoiceMatchingStore } from '@marketplace/procurement/invoice-matching/data-access';
import {
  MismatchCountOptions,
  readMismatchCountOptions,
} from '../mismatch-count-options';

/** What the groups are called. */
const MISMATCH_COUNT_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Draft',
  open: 'Open',
  overdue: 'Overdue',
  paid: 'Paid',
  cancelled: 'Cancelled',
};

/** How many bills are open, late or paid. */
@Component({
  selector: 'procurement-mismatch-count-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (invoices.hasValue()) {
      @if (!invoices.value().items.length) {
        <ds-empty-state [heading]="'There are no bills' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Bills"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (invoices.error()) {
      <core-error-message
        message="We couldn’t load the invoices"
        (retry)="invoices.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((invoices.hasValue() && !invoices.value().items.length))`,
  },
})
export class MismatchCountWidget {
  private readonly widget = injectWidget<MismatchCountOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(InvoiceMatchingStore);
  private readonly texts = inject(Texts);
  protected readonly options = readMismatchCountOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.invoices.hasValue()
      ? (this.invoices.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(MISMATCH_COUNT_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
