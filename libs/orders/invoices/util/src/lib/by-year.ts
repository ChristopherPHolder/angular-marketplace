import type { Invoice } from '@marketplace/entities/invoice/model';
import { groupBy } from '@marketplace/toolkit/collections';
import { Money, sumMoney } from '@marketplace/toolkit/money';

/** What somebody puts into one folder for the tax office. */
export interface InvoiceYear {
  readonly year: string;
  readonly invoices: readonly Invoice[];
  /** Added up in the currency most of them have. */
  readonly total: Money;
  readonly tax: Money;
}

/** Invoices under the year they were issued in. What was called off doesn't count. */
export function byYear(invoices: readonly Invoice[]): readonly InvoiceYear[] {
  const years = groupBy(invoices, ({ issuedAt }) => issuedAt.slice(0, 4));
  return [...years].map(([year, those]) => {
    const currency = mostUsed(those);
    const counted = those.filter(
      ({ status, total }) =>
        status !== 'cancelled' && total.currency === currency,
    );
    const sum = (part: 'total' | 'tax') =>
      sumMoney(
        counted.map((invoice) => signed(invoice, part)),
        currency,
      );
    return { year, invoices: those, total: sum('total'), tax: sum('tax') };
  });
}

/** A credit note takes something away, however its system writes that down. */
function signed(invoice: Invoice, part: 'total' | 'tax'): Money {
  const { amount, currency } = invoice[part];
  return {
    amount: invoice.kind === 'credit-note' ? -Math.abs(amount) : amount,
    currency,
  };
}

function mostUsed(invoices: readonly Invoice[]): string {
  const counts = groupBy(invoices, ({ total }) => total.currency);
  const [[currency]] = [...counts].sort(
    ([, one], [, other]) => other.length - one.length,
  );
  return currency;
}
