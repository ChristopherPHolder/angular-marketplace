import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InvoiceRow } from '@marketplace/entities/invoice/ui';
import { FreightAuditStore } from '@marketplace/shipping-desk/freight-audit/data-access';
import {
  CreditsPendingOptions,
  readCreditsPendingOptions,
} from '../credits-pending-options';

/** Bills that wait for a correction. */
@Component({
  selector: 'shipping-desk-credits-pending-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    InvoiceRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './credits-pending-widget.html',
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
export class CreditsPendingWidget {
  private readonly widget = injectWidget<CreditsPendingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FreightAuditStore);
  protected readonly options = readCreditsPendingOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
