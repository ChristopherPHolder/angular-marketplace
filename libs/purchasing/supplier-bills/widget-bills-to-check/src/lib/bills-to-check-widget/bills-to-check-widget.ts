import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InvoiceRow } from '@marketplace/entities/invoice/ui';
import { SupplierBillsStore } from '@marketplace/purchasing/supplier-bills/data-access';
import {
  BillsToCheckOptions,
  readBillsToCheckOptions,
} from '../bills-to-check-options';

/** Bills of suppliers that nobody has checked. */
@Component({
  selector: 'purchasing-bills-to-check-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    InvoiceRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './bills-to-check-widget.html',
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
export class BillsToCheckWidget {
  private readonly widget = injectWidget<BillsToCheckOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierBillsStore);
  protected readonly options = readBillsToCheckOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: 'dueAt',
    filters: { kind: 'purchase', status: 'open' },
    pageSize: this.options.count,
  }));
}
