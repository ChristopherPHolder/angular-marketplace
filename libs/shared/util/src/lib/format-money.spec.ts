import { formatMoney } from './format-money';

describe('formatMoney', () => {
  it('formats whole amounts in the given currency', () => {
    expect(formatMoney(1200)).toBe('€1,200');
    expect(formatMoney(1200, 'USD')).toBe('$1,200');
  });
});
