import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountOnListing } from '@marketplace/product/basics/testing';
import { IngredientListWidget } from './ingredient-list-widget';

const MUESLI = {
  says: { ingredients: 'Oats, almonds, whey (milk)', traces: 'sesame' },
  options: {
    avoided: [
      { name: 'Milk', words: ['whey'] },
      { name: 'Nuts', words: ['almond'] },
      { name: 'Sesame' },
      { name: 'Egg' },
    ],
  },
};

describe(IngredientListWidget, () => {
  it('stresses what people avoid in a muesli', async () => {
    const { host } = mountOnListing(IngredientListWidget, MUESLI);

    await screen.findByText('May contain traces of:');
    expect(
      [...host.querySelectorAll('strong')].map((one) => one.textContent),
    ).toEqual(['almonds', 'whey', 'milk', 'sesame']);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it.each([
    ['Milk', 'alert', 'Contains Milk'],
    ['Sesame', 'alert', 'May contain traces of Sesame'],
    ['Egg', 'status', 'The seller names nothing you avoid'],
  ])('warns somebody who avoids %s', async (name, role, words) => {
    const { recall } = mountOnListing(IngredientListWidget, MUESLI);

    await userEvent.click(await screen.findByRole('button', { name }));

    const verdict = await screen.findByRole(role);
    expect(verdict.textContent).toContain(words);
    expect(recall('avoids')).toEqual([name]);
  });

  it('knows about earrings what somebody said about another listing', async () => {
    mountOnListing(IngredientListWidget, {
      says: { alloy: ['Silver', 'Copper', 'Nickel'] },
      options: { field: 'alloy', avoided: [{ name: 'Nickel' }] },
      remembers: { avoids: ['Nickel', 'Milk'] },
    });

    const verdict = await screen.findByRole('alert');
    expect(verdict.textContent).toContain('Contains Nickel');
  });

  it('gives its place back when nobody said what is in it', async () => {
    const { host } = mountOnListing(IngredientListWidget, {
      ...MUESLI,
      says: {},
    });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
