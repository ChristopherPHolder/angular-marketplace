import { InsuredThing, coverPrices } from './premium';

const CAR: InsuredThing = {
  kind: 'vehicle',
  worth: 20_000,
  claims: 0,
  excess: 0,
};

describe(coverPrices, () => {
  it('goes from little to everything', () => {
    // 3 % of 20,000 is 600 a year for the one in the middle.
    expect(pricesFor(CAR)).toEqual([
      ['Basics', 25, 300],
      ['Comfort', 50, 600],
      ['All-round', 67.5, 810],
    ]);
  });

  it('costs more after a claim, and less for who pays small things themselves', () => {
    // 600 + 30 % for two claims = 780, less 20 % = 624.
    expect(pricesFor({ ...CAR, claims: 2, excess: 500 })[1]).toEqual([
      'Comfort',
      52,
      624,
    ]);
  });

  it('gives the discount of the last step somebody reached', () => {
    expect(pricesFor({ ...CAR, excess: 499 })).toEqual(
      pricesFor({ ...CAR, excess: 150 }),
    );
  });

  it('stops counting claims at five', () => {
    expect(pricesFor({ ...CAR, claims: 9 })).toEqual(
      pricesFor({ ...CAR, claims: 5 }),
    );
  });

  it('knows that a home is not a phone', () => {
    // 0.12 % of 450,000 is 540 a year, 9 % of 800 is 72.
    expect(pricesFor({ ...CAR, kind: 'home', worth: 450_000 })[1][1]).toBe(45);
    expect(pricesFor({ ...CAR, kind: 'device', worth: 800 })[1][1]).toBe(6);
  });

  it('has a lowest price', () => {
    expect(pricesFor({ ...CAR, kind: 'device', worth: 50 })[0]).toEqual([
      'Basics',
      2,
      24,
    ]);
  });

  it('asks for twelve times the month in a year, also after rounding', () => {
    // 7,777 doesn't divide into twelve even parts.
    expect(pricesFor({ ...CAR, worth: 7777 })).toEqual([
      ['Basics', 9.72, 116.64],
      ['Comfort', 19.44, 233.28],
      ['All-round', 26.25, 315],
    ]);
  });

  function pricesFor(thing: InsuredThing) {
    return coverPrices(thing).map(
      ({ cover, monthly, yearly }) => [cover.name, monthly, yearly] as const,
    );
  }
});
