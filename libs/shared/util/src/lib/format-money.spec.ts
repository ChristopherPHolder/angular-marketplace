import { formatMoney } from './format-money';

describe(formatMoney, () => {
  it('formats whole amounts in euros by default', () => {
    expect(formatMoney(1200)).toBe('€1,200');
  });

  it('formats in the given currency', () => {
    expect(formatMoney(1200, 'USD')).toBe('$1,200');
  });
});
