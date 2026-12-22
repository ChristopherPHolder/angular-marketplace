import { metricFormat } from './metric-format';

describe(metricFormat, () => {
  it('writes money in the currency of the market, without cents', () => {
    const format = new Intl.NumberFormat('en', metricFormat('money', 'CHF'));

    expect(format.format(1234.5)).toBe('CHF\u00a01,235');
  });

  it('keeps one digit of everything else', () => {
    const format = new Intl.NumberFormat('en', metricFormat('number', 'CHF'));

    expect(format.format(3.456)).toBe('3.5');
  });
});
