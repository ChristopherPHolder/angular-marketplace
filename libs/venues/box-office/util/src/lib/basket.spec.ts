import { EMPTY_HALL, HallPlan } from '@marketplace/toolkit/hall-plan';
import { basketLines, placesToHold, withoutGone } from './basket';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const PLAN: HallPlan = {
  ...EMPTY_HALL,
  parts: [
    {
      id: 'A',
      name: 'Stalls',
      kind: 'rows',
      at: { x: 10, y: 6 },
      rows: [{ name: '1', seats: 6 }],
    },
    {
      id: 'S',
      name: 'Standing',
      kind: 'standing',
      at: { x: 10, y: 10 },
      outline: [],
      capacity: 20,
    },
  ],
};
const SEATS = {
  id: 'seats',
  name: 'Seats',
  color: '1',
  price: euros(40),
  reduced: euros(28),
  places: ['A'],
};
const FLOOR = {
  id: 'floor',
  name: 'Floor',
  color: '2',
  price: euros(20.5),
  places: ['S'],
};

describe(basketLines, () => {
  it('counts everybody who stands, and those who pay less', () => {
    const lines = basketLines(PLAN, [SEATS, FLOOR], {
      chosen: ['A/1/1', 'A/1/2', 'S'],
      standing: new Map([['S', 3]]),
      reduced: new Map([['seats', 1]]),
    });

    expect(lines).toMatchObject([
      { places: ['A/1/1', 'A/1/2'], reduced: 1, total: euros(68) },
      { places: ['S', 'S', 'S'], reduced: 0, total: euros(61.5) },
    ]);
    expect(placesToHold(lines)).toEqual({
      places: ['A/1/1', 'A/1/2', 'S', 'S', 'S'],
      reduced: ['A/1/1'],
    });
  });

  it('never reduces what has no reduced price, or more than there are', () => {
    const lines = basketLines(PLAN, [SEATS, FLOOR], {
      chosen: ['A/1/1', 'S'],
      reduced: new Map([
        ['seats', 5],
        ['floor', 1],
      ]),
    });

    expect(lines.map(({ reduced }) => reduced)).toEqual([1, 0]);
  });

  it('leaves out what has no price', () => {
    expect(basketLines(PLAN, [SEATS], { chosen: ['S'] })).toEqual([]);
  });
});

describe(withoutGone, () => {
  it('keeps what nobody else took', () => {
    expect(withoutGone(['A/1/1', 'A/1/2', 'S'], ['A/1/2', 'S'])).toEqual([
      'A/1/1',
    ]);
  });
});
