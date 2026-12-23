import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountOnListing, wordsOf } from '@marketplace/product/basics/testing';
import { ScaledAmountsWidget } from './scaled-amounts-widget';

const RISOTTO = {
  says: {
    recipe: ['Rice | 300 g', 'Stock | 800 ml', 'Onions | 1', 'Salt | a pinch'],
    serves: 4,
  },
  fields: {
    recipe: {
      type: 'table',
      settings: {
        columns: [
          { name: 'what', label: 'Ingredient' },
          { name: 'much', label: 'Amount' },
        ],
      },
    },
  },
  options: { field: 'recipe', countField: 'serves', asks: 'Guests' },
};

describe(ScaledAmountsWidget, () => {
  it('cooks for more guests, in units people use', async () => {
    mountOnListing(ScaledAmountsWidget, RISOTTO);
    await expect
      .poll(readParts)
      .toEqual(['Rice 300 g', 'Stock 800 ml', 'Onions 1', 'Salt a pinch']);

    await write('Guests', '20');

    await expect
      .poll(readParts)
      .toEqual(['Rice 1.5 kg', 'Stock 4 l', 'Onions 5', 'Salt a pinch']);
  });

  it('cooks with the rice that is left', async () => {
    mountOnListing(ScaledAmountsWidget, RISOTTO);
    await userEvent.selectOptions(
      await screen.findByRole('combobox'),
      screen.getByRole('option', { name: 'Rice' }),
    );

    await write('I have', '160');

    await expect.poll(() => readParts()[0]).toBe('Rice 150 g');
    await write('I have', '20');
    expect(await screen.findByText('That is too little')).toBeTruthy();
  });

  it('mixes any amount of a glue, by the numbers in a column', async () => {
    mountOnListing(ScaledAmountsWidget, {
      says: { mixture: ['Resin | 100', 'Hardener | 40'] },
      fields: {
        mixture: {
          type: 'table',
          settings: {
            columns: [
              { name: 'part', label: 'Part' },
              { name: 'much', label: 'Much', type: 'number', unit: 'ml' },
            ],
          },
        },
      },
      options: {
        field: 'mixture',
        count: 1,
        step: 0.5,
        asks: 'Square meters',
        asksWhatIsThere: false,
      },
    });
    await screen.findByText('Resin');

    await write('Square meters', '2.5');

    await expect.poll(readParts).toEqual(['Resin 250 ml', 'Hardener 100 ml']);
    expect(screen.queryByRole('combobox')).toBeNull();
  });

  it('gives its place back when there is nothing to scale', async () => {
    const { host } = mountOnListing(ScaledAmountsWidget, {
      ...RISOTTO,
      says: { recipe: ['Salt | a pinch'] },
    });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readParts = () =>
    screen
      .queryAllByRole('term')
      .map((term) => wordsOf(term.parentElement ?? term));
  const write = async (name: string, much: string) => {
    const field = await screen.findByLabelText(new RegExp(`^${name}`));
    await userEvent.clear(field);
    await userEvent.type(field, `${much}{Tab}`);
  };
});
