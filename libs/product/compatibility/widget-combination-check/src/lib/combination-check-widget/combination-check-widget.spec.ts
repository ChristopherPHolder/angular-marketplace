import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  readAnswer,
  wordsOf,
} from '@marketplace/product/basics/testing';
import { CombinationCheckWidget } from './combination-check-widget';

const COLUMNS = [
  { name: 'with', label: 'With' },
  { name: 'how', label: 'How' },
  { name: 'why', label: 'Why' },
];
const PAINT = {
  says: {
    combinations: [
      'Bare wood | good | ',
      'Metal | careful | Sand it first',
      'Wallpaper | no | It comes off',
    ],
  },
  fields: { combinations: { type: 'table', settings: { columns: COLUMNS } } },
};

describe(CombinationCheckWidget, () => {
  it('goes by the worst of what somebody paints, and says why', async () => {
    mountOnListing(CombinationCheckWidget, PAINT);

    await pick('Bare wood');
    await expect
      .poll(readAnswer)
      .toBe('These go together Bare wood: These go together');

    await pick('Wallpaper');
    await expect
      .poll(readAnswer)
      .toBe(
        'Don’t use these together Wallpaper: It comes off Bare wood: These go together',
      );

    await pick('Wallpaper');
    await expect.poll(readAnswer).toMatch(/^These go together/);
  });

  it('finds a dish for a wine among many, and keeps what is picked', async () => {
    mountOnListing(CombinationCheckWidget, {
      says: { dishes: ['Trout | yes', 'Stew | no', 'Trifle | often'] },
      fields: {
        dishes: { type: 'table', settings: { columns: COLUMNS.slice(0, 2) } },
      },
      options: { field: 'dishes', searchFrom: 4 },
    });
    expect(await screen.findAllByRole('button')).toHaveLength(3);
    expect(screen.queryByRole('searchbox')).toBeNull();

    await pick('Trifle');

    await expect.poll(readAnswer).toMatch(/^Better ask the seller about this/);
  });

  it('searches a long list', async () => {
    mountOnListing(CombinationCheckWidget, {
      ...PAINT,
      says: {
        combinations: [
          ...PAINT.says.combinations,
          'Metal pipes | no | Too hot',
        ],
      },
      options: { searchFrom: 4 },
    });
    await pick('Bare wood');

    await userEvent.type(screen.getByRole('searchbox'), 'metal');

    await expect
      .poll(() =>
        screen
          .getAllByRole('button', { name: /wood|metal|wall/i })
          .map((one) => wordsOf(one)),
      )
      .toEqual(['Bare wood', 'Metal', 'Metal pipes']);
  });

  it('gives its place back without a table', async () => {
    const { host } = mountOnListing(CombinationCheckWidget);

    await expect.poll(() => host.hidden).toBe(true);
  });

  const pick = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));
});
