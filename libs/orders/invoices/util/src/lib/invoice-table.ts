import { toCsv } from '@marketplace/core/reporting/util';
import type { Invoice } from '@marketplace/entities/invoice/model';

/** A table for a spreadsheet or whoever does the taxes, one row per invoice. */
export function invoiceTable(
  invoices: readonly Invoice[],
  say: (text: string) => string,
): string {
  const columns = [
    'Number',
    'Date',
    'From',
    'Net',
    'Tax',
    'Tax rate',
    'Total',
    'Currency',
    'Paid on',
  ];
  return toCsv(
    columns.map(say),
    invoices.map(
      ({ number, issuedAt, issuer, net, tax, taxRate, total, paidAt }) => [
        number,
        issuedAt.slice(0, 10),
        issuer,
        net.amount,
        tax.amount,
        taxRate,
        total.amount,
        total.currency,
        paidAt?.slice(0, 10),
      ],
    ),
  );
}
