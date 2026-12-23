import { canGiveBack, deskTotals, totalOf } from './desk-day';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const TICKETS = [
  { status: 'inside', price: euros(20), desk: 'Side', paidWith: 'cash' },
  { status: 'valid', price: euros(30), desk: 'Main', paidWith: 'card' },
  { status: 'valid', price: euros(10), desk: 'Main', paidWith: 'cash' },
  { status: 'cancelled', price: euros(90), desk: 'Main', paidWith: 'cash' },
  { status: 'reserved', price: euros(90) },
  { status: 'valid', price: euros(5) },
] as const;

describe(deskTotals, () => {
  it('says what has to be in each till', () => {
    expect(deskTotals(TICKETS, 'EUR')).toEqual([
      {
        desk: 'Main',
        tickets: 2,
        cash: euros(10),
        card: euros(30),
        total: euros(40),
      },
      {
        desk: 'Side',
        tickets: 1,
        cash: euros(20),
        card: euros(0),
        total: euros(20),
      },
      {
        desk: undefined,
        tickets: 1,
        cash: euros(0),
        card: euros(0),
        total: euros(5),
      },
    ]);
  });
});

describe(totalOf, () => {
  it('counts no money for what was given back or never paid', () => {
    expect(totalOf(TICKETS, 'EUR')).toMatchObject({
      tickets: 4,
      total: euros(65),
    });
  });
});

describe(canGiveBack, () => {
  it('takes back nothing from people who were inside', () => {
    expect(TICKETS.map(canGiveBack)).toEqual([
      false,
      true,
      true,
      false,
      false,
      true,
    ]);
  });
});
