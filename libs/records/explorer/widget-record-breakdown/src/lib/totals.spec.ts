import { isAboutMoney, totalsOf } from './totals';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const ORDERS = [
  { id: '1', status: 'paid', pieces: 2, total: euros(10) },
  { id: '2', status: 'placed', pieces: 9, total: euros(5) },
  { id: '3', status: 'paid', pieces: 1, total: euros(20) },
  { id: '4', pieces: 1 },
];

describe(totalsOf, () => {
  it('counts them, the largest group first', () => {
    expect(totalsOf(ORDERS, 'status', '')).toEqual([
      { group: 'paid', value: 2 },
      { group: 'placed', value: 1 },
      { group: '–', value: 1 },
    ]);
  });

  it('adds up numbers and money', () => {
    expect(totalsOf(ORDERS, 'status', 'pieces')[0]).toEqual({
      group: 'placed',
      value: 9,
    });
    expect(totalsOf(ORDERS, 'status', 'total')[0]).toEqual({
      group: 'paid',
      value: 30,
    });
  });

  it('knows money when it sees it', () => {
    expect(isAboutMoney(ORDERS, 'total')).toBe(true);
    expect(isAboutMoney(ORDERS, 'pieces')).toBe(false);
  });
});
