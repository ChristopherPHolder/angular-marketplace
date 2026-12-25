import { KindViews } from '@marketplace/core/kinds/util';
import { Invoice, INVOICE_KIND } from '@marketplace/entities/invoice/model';
import { InvoiceHighlight } from './invoice-highlight/invoice-highlight';
import { InvoiceInside } from './invoice-inside/invoice-inside';

/** What only invoices have, for the views and pages that all kinds share. */
export const INVOICE_VIEWS: KindViews<Invoice> = {
  kind: INVOICE_KIND,
  highlight: InvoiceHighlight,
  inside: InvoiceInside,
};
