import { ifNobodyActs } from './if-nobody-acts';

describe(ifNobodyActs, () => {
  const rules = {
    deadlines: {
      placed: { days: 3, then: 'cancel' },
      paid: { days: 2, then: 'go-on' },
      preparing: { days: 4, then: 'remind' },
    },
  } as const;

  it('goes on until the sale stands still', () => {
    expect(ifNobodyActs(rules, 'paid')).toEqual([
      { day: 0, status: 'paid', what: 'starts' },
      { day: 2, status: 'preparing', what: 'becomes' },
      { day: 6, status: 'preparing', what: 'reminds' },
    ]);
    expect(ifNobodyActs(rules, 'placed').at(-1)).toEqual({
      day: 3,
      status: 'cancelled',
      what: 'becomes',
    });
  });

  it('waits forever without a deadline', () => {
    expect(ifNobodyActs({}, 'placed')).toHaveLength(1);
  });
});
