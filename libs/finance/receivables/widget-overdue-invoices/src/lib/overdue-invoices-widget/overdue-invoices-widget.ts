import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReceivablesStore } from '@marketplace/finance/receivables/data-access';
import { OverdueInvoicesCompactRows } from '../overdue-invoices-compact-rows/overdue-invoices-compact-rows';
import {
  OverdueInvoicesOptions,
  readOverdueInvoicesOptions,
} from '../overdue-invoices-options';
import { OverdueInvoicesTable } from '../overdue-invoices-table/overdue-invoices-table';

/** Bills that should have been paid. */
@Component({
  selector: 'finance-overdue-invoices-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    OverdueInvoicesCompactRows,
    OverdueInvoicesTable,
    TextPipe,
  ],
  templateUrl: './overdue-invoices-widget.html',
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
export class OverdueInvoicesWidget {
  private readonly widget = injectWidget<OverdueInvoicesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReceivablesStore);
  protected readonly design = this.widget.design ?? 'table';
  protected readonly options = readOverdueInvoicesOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'overdue' },
    pageSize: this.options.count,
  }));
}
