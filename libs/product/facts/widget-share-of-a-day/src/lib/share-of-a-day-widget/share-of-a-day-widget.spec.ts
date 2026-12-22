import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { ShareOfADayWidget } from './share-of-a-day-widget';

const TABLE = {
  type: 'table',
  settings: { columns: [{ label: 'What' }, { label: 'Amount' }] },
};
const BREAD = {
  says: {
    'nutrition-values': ['Energy | 250 kcal', 'Salt | 1.2 g', 'Yeast | a bit'],
    portion: 50,
    content: 750,
  },
  fields: {
    'nutrition-values': TABLE,
    portion: { unit: 'g' },
    content: { unit: 'g' },
  },
};

describe(ShareOfADayWidget, () => {
  it('starts with a slice of bread', async () => {
    mountOnListing(ShareOfADayWidget, BREAD);

    expect(await readRows()).toEqual([
      'Energy 125 kcal 6%',
      'Salt 0.6 g 10%',
      'Yeast a bit',
    ]);
  });

  it.each([
    ['100 g', 'Energy 250 kcal 13%'],
    ['All of it (750 g)', 'Energy 1,875 kcal 94%'],
  ])('knows what is in %s', async (name, energy) => {
    mountOnListing(ShareOfADayWidget, BREAD);

    await userEvent.click(await screen.findByRole('radio', { name }));

    await expect.poll(async () => (await readRows())[0]).toBe(energy);
  });

  it('counts for somebody’s own amount', async () => {
    mountOnListing(ShareOfADayWidget, BREAD);
    await userEvent.click(
      await screen.findByRole('radio', { name: 'My own amount' }),
    );

    const amount = await screen.findByLabelText('Amount');
    await userEvent.clear(amount);
    await userEvent.type(amount, '200');
    await userEvent.tab();

    await expect
      .poll(async () => (await readRows())[0])
      .toBe('Energy 500 kcal 25%');
  });

  it('knows how far a capsule goes, with needs of its own', async () => {
    mountOnListing(ShareOfADayWidget, {
      says: { inside: ['Magnesium | 150 mg'] },
      fields: { inside: TABLE },
      options: {
        field: 'inside',
        per: 1,
        unit: 'capsules',
        needs: [{ name: 'Magnesium', amount: '300 mg' }],
      },
    });

    expect(await readRows()).toEqual(['Magnesium 150 mg 50%']);
    expect(screen.getByRole('radio', { name: '1 capsules' })).toBeTruthy();
  });

  it('gives its place back without a table', async () => {
    const { host } = mountOnListing(ShareOfADayWidget, { ...BREAD, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readRows = async () =>
    wordsOfAll((await screen.findAllByRole('row')).slice(1));
});
