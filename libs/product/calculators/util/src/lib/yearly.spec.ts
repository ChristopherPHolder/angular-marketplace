import { questions } from './questions';
import {
  addUp,
  addUpUsual,
  questionsFor,
  yearlyAmounts,
  yearlyLines,
} from './yearly';

const COSTS = yearlyLines('Costs').read([
  {
    name: 'Fuel',
    field: 'consumption',
    usual: 7,
    uses: 'way',
    per: 100,
    priceFrom: 'liter',
  },
  { name: 'Insurance', amount: 480 },
  { name: 'Tax', field: 'tax' },
]);
const known = (field: string) => (field === 'consumption' ? 5 : undefined);

describe(yearlyAmounts, () => {
  it('counts what depends on use, and what is the same every year', () => {
    const amounts = yearlyAmounts(COSTS, { way: 10_000, liter: 2 }, known);

    expect(amounts).toEqual([
      { name: 'Fuel', amount: 1000, usual: 1400 },
      { name: 'Insurance', amount: 480, usual: 480 },
    ]);
    expect(addUp(amounts)).toBe(1480);
    expect(addUpUsual(amounts)).toBe(1880);
  });

  it('costs nothing where nobody uses it', () => {
    expect(yearlyAmounts(COSTS, {}, known)[0]).toMatchObject({ amount: 0 });
  });
});

describe(questionsFor, () => {
  it('asks only what something counts with', () => {
    const asked = questions().read(
      ['way', 'liter', 'tread', 'days'].map((name) => ({
        name,
        ...(name === 'tread' && { field: 'tread' }),
      })),
    );
    const names = (known: (field: string) => number | undefined) =>
      questionsFor(asked, COSTS, known).map(({ name }) => name);

    expect(names(known)).toEqual(['way', 'liter']);
    expect(names(() => undefined)).toEqual([]);
  });
});
