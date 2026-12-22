import { barcodeOf } from './barcode';
import { DocumentLine } from './business-documents';
import { balancesOf, totalsOf } from './totals';

describe(totalsOf, () => {
  it('adds tax to prices between companies', () => {
    const totals = totalsOf({
      currency: 'EUR',
      pricesIncludeTax: false,
      lines: [lineOf(100, 20), lineOf(9.99, 10, 3)],
    });

    expect(totals.net.amount).toBe(129.97);
    expect(
      totals.taxes.map(({ rate, amount }) => [rate, amount.amount]),
    ).toEqual([
      [10, 3],
      [20, 20],
    ]);
    expect(totals.total.amount).toBe(152.97);
  });

  it('finds the tax in prices of a shop', () => {
    const totals = totalsOf({
      currency: 'EUR',
      pricesIncludeTax: true,
      lines: [lineOf(120, 20), lineOf(-12, 20)],
      paid: euros(50),
    });

    expect(totals.total.amount).toBe(108);
    expect(totals.net.amount).toBe(90);
    expect(totals.due.amount).toBe(58);
  });

  it('rounds once per rate, not per line', () => {
    const lines = Array.from({ length: 3 }, () => lineOf(0.33, 20));

    const totals = totalsOf({
      currency: 'EUR',
      pricesIncludeTax: false,
      lines,
    });

    expect(totals.taxes[0].amount.amount).toBe(0.2);
  });
});

describe(balancesOf, () => {
  it('says what was left after every entry', () => {
    const entries = balancesOf({
      opening: euros(10),
      entries: [
        { date: '2026-12-01', label: 'Sale', amount: euros(25.5) },
        { date: '2026-12-02', label: 'Payout', amount: euros(-30) },
      ],
    });

    expect(entries.map(({ balance }) => balance.amount)).toEqual([35.5, 5.5]);
  });
});

describe(barcodeOf, () => {
  it('starts, ends and leaves room like Code 128', () => {
    // 11 per character, with start and check, 13 for the end, 20 of white.
    expect(barcodeOf('AB-12')?.width).toBe(7 * 11 + 13 + 20);
    expect(barcodeOf('AB-12')?.bars[0]).toEqual({ at: 10, width: 2 });
  });

  it('does not pretend to write what it can not', () => {
    expect(barcodeOf('Gutschein für dich')).toBeUndefined();
    expect(barcodeOf('')).toBeUndefined();
  });
});

function lineOf(price: number, taxRate: number, quantity = 1): DocumentLine {
  return { label: 'Something', price: euros(price), taxRate, quantity };
}

function euros(amount: number) {
  return { amount, currency: 'EUR' };
}
