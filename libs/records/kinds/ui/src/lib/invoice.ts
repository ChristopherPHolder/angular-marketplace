import {
  InvoiceCard,
  InvoiceHighlight,
  InvoiceInspector,
  InvoiceLabel,
  InvoiceRow,
  InvoiceTile,
  InvoiceWays,
} from '@marketplace/entities/invoice/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws invoices. */
export const invoiceViews: RecordViews = {
  input: 'invoice',
  inputs: 'invoices',
  ways: InvoiceWays,
  row: InvoiceRow,
  card: InvoiceCard,
  label: InvoiceLabel,
  inspector: InvoiceInspector,
  looks: [InvoiceLabel, InvoiceHighlight, InvoiceCard, InvoiceTile],
};
