import { Component, inject } from '@angular/core';
import { SellerInvoicesStore } from '@marketplace/commissions/seller-invoices/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InvoiceRow } from '@marketplace/entities/invoice/ui';
import {
  UnpaidInvoicesOptions,
  readUnpaidInvoicesOptions,
} from '../unpaid-invoices-options';

/** Invoices still open, the next due first. */
@Component({
  selector: 'commissions-unpaid-invoices-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    InvoiceRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './unpaid-invoices-widget.html',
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
export class UnpaidInvoicesWidget {
  private readonly widget = injectWidget<UnpaidInvoicesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SellerInvoicesStore);
  protected readonly options = readUnpaidInvoicesOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
