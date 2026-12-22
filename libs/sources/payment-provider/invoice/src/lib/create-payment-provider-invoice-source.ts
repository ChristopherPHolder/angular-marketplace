import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { InvoiceSource } from '@marketplace/entities/invoice/contract';
import {
  canInvoiceBecome,
  selectInvoices,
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
): InvoiceSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectInvoices((await account.all('invoices')).map(toInvoice), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('invoices', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toInvoice);
    },
    create: async (draft) =>
      toInvoice(await account.create('invoices', fromInvoice(draft))),
    async change(id, changes) {
      const theirs = await account.one('invoices', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no invoice ${id}`);
      const before = toInvoice(theirs);
      if (changes.status && !canInvoiceBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This invoice is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toInvoice(
        await account.change(
          'invoices',
          theirs.id,
          fromInvoice({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} invoices in the payment provider from here`,
  );
}
