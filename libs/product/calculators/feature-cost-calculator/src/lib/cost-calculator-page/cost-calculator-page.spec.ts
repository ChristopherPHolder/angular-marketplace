import { fireEvent, screen } from '@testing-library/dom';
import { Options, Slots } from '@marketplace/core/configuration/util';
import { openOnListing, wordsOf } from '@marketplace/product/basics/testing';
import { CostCalculatorPage } from './cost-calculator-page';

const placed = (options: Options): Slots => ({
  main: [
    {
      arrange: 'stack',
      widgets: [{ widget: 'product/calculators/running-costs', options }],
    },
  ],
});
const VAN = {
  says: { consumption: 5 },
  listing: { title: 'White van', price: { amount: 10_000, currency: 'EUR' } },
  market: {
    catalog: {
      thing: {
        label: 'Thing',
        attributes: [
          { name: 'consumption', label: 'Consumption', type: 'number' },
        ],
        slots: placed({
          asks: [
            { name: 'way', label: 'A year', standard: 10_000, max: 40_000 },
          ],
          costs: [
            {
              name: 'Fuel',
              field: 'consumption',
              uses: 'way',
              per: 100,
              price: 2,
            },
          ],
          losesEachYear: 20,
        }),
      },
    },
  },
};

describe(CostCalculatorPage, () => {
  it('adds what a van loses to what it takes to run', async () => {
    const { read } = await openOnListing(CostCalculatorPage, VAN);

    await expect
      .poll(readFigures)
      .toBe('Together €11,723 A month €195 What you still get for it €3,277');
    expect(read()).toContain('White van');
    expect(read()).toContain('Loss of value €6,723 Fuel €5,000');
  });

  it('counts for somebody who sells it again after a year', async () => {
    await openOnListing(CostCalculatorPage, VAN);

    await set('How long you keep it', 1);
    await set('Value it loses every year', 10);
    await set('A year', 5000);

    await expect
      .poll(readFigures)
      .toBe('Together €1,500 A month €125 What you still get for it €9,000');
  });

  it('says so when nobody knows what it takes', async () => {
    await openOnListing(CostCalculatorPage, { ...VAN, says: {} });

    expect(
      await screen.findByText('Nobody knows what this costs over the years'),
    ).toBeTruthy();
  });

  const readFigures = async () => wordsOf(await screen.findByRole('status'));
  const set = async (name: string, value: number) =>
    fireEvent.input(await screen.findByRole('slider', { name }), {
      target: { value: String(value) },
    });
});
