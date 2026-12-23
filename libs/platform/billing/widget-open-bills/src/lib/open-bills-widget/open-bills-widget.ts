import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InvoiceCard } from '@marketplace/entities/invoice/ui';
import { BillingStore } from '@marketplace/platform/billing/data-access';
import { OpenBillsOptions, readOpenBillsOptions } from '../open-bills-options';

/** The bills that are not paid yet. */
@Component({
  selector: 'platform-open-bills-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    InvoiceCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './open-bills-widget.html',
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
export class OpenBillsWidget {
  private readonly widget = injectWidget<OpenBillsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BillingStore);
  protected readonly options = readOpenBillsOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: '-issuedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
