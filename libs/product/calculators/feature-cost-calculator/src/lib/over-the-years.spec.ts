import { overTheYears } from './over-the-years';

const FUEL = { name: 'Fuel', amount: 1000, usual: 1000 };

describe(overTheYears, () => {
  it('counts what it loses, and what it takes to run', () => {
    expect(
      overTheYears({
        price: 8000,
        yearly: [FUEL],
        years: 2,
        losesEachYear: 50,
      }),
    ).toEqual({ losses: [4000, 2000], worth: 2000, total: 8000 });
  });

  it('costs only what it takes to run when it keeps its value', () => {
    expect(
      overTheYears({ price: 500, yearly: [FUEL], years: 3, losesEachYear: 0 }),
    ).toEqual({ losses: [0, 0, 0], worth: 500, total: 3000 });
  });
});
