import { Load, carriagePrices } from './carriage';

const PIANO: Load = {
  kilometers: 100,
  kilograms: 400,
  canRoll: true,
  hasStairs: false,
};

describe(carriagePrices, () => {
  it('costs less for who can wait, and more for tomorrow', () => {
    // 60 to start, and 100 km at 1.10.
    expect(
      carriagePrices(PIANO).map(({ service, total }) => [service.name, total]),
    ).toEqual([
      ['On the next tour', 136],
      ['On your day', 170],
      ['Tomorrow', 255],
    ]);
  });

  it.each([
    { kilograms: 100, total: 120 },
    { kilograms: 101, total: 170 },
    { kilograms: 3500, total: 230 },
    { kilograms: 8000, total: 320 },
  ])('takes a vehicle that carries $kilograms kg', ({ kilograms, total }) => {
    expect(usualPrice({ kilograms })).toBe(total);
  });

  it('counts the people who have to lift it, and the stairs', () => {
    // A quarter of the 110 for the way is 27.50.
    expect(usualPrice({ canRoll: false })).toBe(198);
    expect(usualPrice({ hasStairs: true })).toBe(215);
  });

  it('has no price for what no road carries', () => {
    expect(carriagePrices({ ...PIANO, kilograms: 40_001 })).toEqual([]);
  });

  function usualPrice(changes: Partial<Load>) {
    return carriagePrices({ ...PIANO, ...changes }).find(
      ({ service }) => service.name === 'On your day',
    )?.total;
  }
});
