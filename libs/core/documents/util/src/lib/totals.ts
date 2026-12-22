import { Money, percentageOf, sumMoney } from '@marketplace/toolkit/money';
import {
  DocumentLine,
  PricedDocument,
  StatementDocument,
  StatementEntry,
} from './business-documents';

export interface DocumentTax {
  /** In percent. */
  readonly rate: number;
  readonly amount: Money;
}

export interface DocumentTotals {
  readonly net: Money;
  /** From the lowest rate to the highest. */
  readonly taxes: readonly DocumentTax[];
  readonly total: Money;
  /** What is still to pay. */
  readonly due: Money;
}

export function amountOf({ price, quantity }: DocumentLine): Money {
  return percentageOf(price, quantity * 100);
}

/** Rounds once per tax rate, not per line: tax offices add it up that way. */
export function totalsOf({
  lines,
  currency,
  pricesIncludeTax,
  paid,
}: Pick<
  PricedDocument,
  'lines' | 'currency' | 'pricesIncludeTax' | 'paid'
>): DocumentTotals {
  const rates = [...new Set(lines.map(({ taxRate }) => taxRate))];
  const taxes = rates
    .sort((one, other) => one - other)
    .map((rate) => {
      const taxed = lines.filter(({ taxRate }) => taxRate === rate);
      const sum = sumMoney(taxed.map(amountOf), currency);
      const share = pricesIncludeTax ? (rate * 100) / (100 + rate) : rate;
      return { rate, amount: percentageOf(sum, share) };
    });
  const listed = sumMoney(lines.map(amountOf), currency);
  const tax = sumMoney(
    taxes.map(({ amount }) => amount),
    currency,
  );
  const net = pricesIncludeTax ? minus(listed, tax) : listed;
  const total = pricesIncludeTax ? listed : sumMoney([net, tax], currency);
  return { net, taxes, total, due: paid ? minus(total, paid) : total };
}

export interface BalancedEntry extends StatementEntry {
  readonly balance: Money;
}

/** Every entry with what was left after it. The last one is the end. */
export function balancesOf({
  opening,
  entries,
}: Pick<StatementDocument, 'opening' | 'entries'>): BalancedEntry[] {
  let balance = opening;
  return entries.map((entry) => {
    balance = sumMoney([balance, entry.amount], opening.currency);
    return { ...entry, balance };
  });
}

function minus(from: Money, taken: Money): Money {
  return sumMoney([from, { ...taken, amount: -taken.amount }], from.currency);
}
