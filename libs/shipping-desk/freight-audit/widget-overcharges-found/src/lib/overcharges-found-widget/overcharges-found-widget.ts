import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { INVOICE_KIND_OPTIONS } from '@marketplace/entities/invoice/model';
import {
  InvoiceLabel,
  InvoiceTitlePipe,
} from '@marketplace/entities/invoice/ui';
import { FreightAuditStore } from '@marketplace/shipping-desk/freight-audit/data-access';
import {
  OverchargesFoundOptions,
  readOverchargesFoundOptions,
} from '../overcharges-found-options';

/** Bills that have not been paid because they look wrong. */
@Component({
  selector: 'shipping-desk-overcharges-found-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    InvoiceLabel,
    InvoiceTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './overcharges-found-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((invoices.hasValue() && !invoices.value().items.length))`,
  },
})
export class OverchargesFoundWidget {
  private readonly widget = injectWidget<OverchargesFoundOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FreightAuditStore);
  protected readonly options = readOverchargesFoundOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: '-total',
    filters: { status: 'overdue' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = INVOICE_KIND_OPTIONS;
}
