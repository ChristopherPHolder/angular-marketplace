import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PayablesStore } from '@marketplace/finance/payables/data-access';
import { BillsDueOptions, readBillsDueOptions } from '../bills-due-options';

/** How much money waits to be paid, and how urgent it is. */
@Component({
  selector: 'finance-bills-due-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (invoices.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'There are no bills' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          [label]="options.title"
          partLabel="State"
          valueLabel="Amount"
          [parts]="entries()"
          [format]="{
            style: 'currency',
            currency: currency(),
            maximumFractionDigits: 0,
          }"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((invoices.hasValue() && !rows().length))`,
  },
})
export class BillsDueWidget {
  private readonly widget = injectWidget<BillsDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PayablesStore);
  protected readonly options = readBillsDueOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({ pageSize: 100 }));
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly rows = computed(() => {
    const items = this.invoices.hasValue()
      ? (this.invoices.value()?.items ?? [])
      : [];
    const groups = [
      ['open', 'Not yet due'],
      ['overdue', 'Overdue'],
      ['draft', 'Still a draft'],
    ] as const;
    return groups
      .map(([value, label]) => ({
        label,
        value: items
          .filter((one) => one.status === value)
          .reduce((all, one) => all + one.total.amount, 0),
      }))
      .filter((row) => row.value > 0);
  });
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
