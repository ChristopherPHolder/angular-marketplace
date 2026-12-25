import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Invoice,
  INVOICE_KIND,
  InvoiceDraft,
} from '@marketplace/entities/invoice/model';
import {
  PaymentProviderConnection,
  toOwnId,
} from '@marketplace/sources/payment-provider/connection';
import { fromInvoice, toInvoice } from './to-invoice';

/** Invoices from the payment provider. */
export function createPaymentProviderInvoiceSource(
  market: MarketConfiguration,
  connection: PaymentProviderConnection,
): DataSource<Invoice, InvoiceDraft> {
  return providerSource({
    kind: INVOICE_KIND,
    account: connection.account(market),
    resource: 'invoices',
    toOwnId,
    toOurs: toInvoice,
    toTheirs: fromInvoice,
    cannot: ['remove'],
  });
}
