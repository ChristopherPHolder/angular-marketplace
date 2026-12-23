import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import {
  INVOICE_KIND_OPTIONS,
  INVOICE_STATUSES,
  Invoice,
  invoiceTitle,
} from '@marketplace/entities/invoice/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load invoices, and what is worth knowing about each. */
export const invoiceData = recordData<Invoice>({
  loader: InvoiceLoader,
  repository: InvoiceRepository,
  label: 'Invoice',
  failed: 'We couldn’t load the invoices',
  titleOf: invoiceTitle,
  sort: '-issuedAt',
  statuses: INVOICE_STATUSES,
  choices: { status: INVOICE_STATUSES, kind: INVOICE_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'net', label: 'Before tax', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});
