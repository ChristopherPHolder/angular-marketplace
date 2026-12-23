import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { openOnListing } from '@marketplace/product/basics/testing';
import { MySizesPage } from './my-sizes-page';

const kind = (
  label: string,
  columns: readonly object[],
  standard: readonly string[],
) => ({
  label,
  attributes: [
    {
      name: 'sizes',
      label: 'Sizes',
      type: 'table',
      settings: { columns, standard },
    },
  ],
});
const market = {
  catalog: {
    boot: kind(
      'Boots',
      [
        { name: 'eu', label: 'EU' },
        { name: 'uk', label: 'UK' },
        { name: 'foot', label: 'Foot', unit: 'cm' },
      ],
      ['41 | 7 | 26', '42 | 8 | 26.7'],
    ),
    ring: kind(
      'Rings',
      [
        { name: 'size', label: 'Size' },
        { name: 'finger', label: 'Finger', unit: 'mm' },
      ],
      ['52 | 52', '54 | 54'],
    ),
  },
};

describe(MySizesPage, () => {
  it('knows the size of every kind by one measure each', async () => {
    const { recall } = await openOnListing(MySizesPage, { market });
    await expect.poll(() => read('Boots')).toBe('');

    await userEvent.type(
      screen.getByRole('textbox', { name: /^Foot/ }),
      '26.4{Tab}',
    );

    await expect.poll(() => read('Boots')).toBe('42');
    expect(screen.getByText('UK 8')).toBeTruthy();
    expect(read('Rings')).toBe('');
    expect(recall('measures')).toEqual({ foot: 26.4 });
  });

  it('believes what somebody says about their finger', async () => {
    const { recall } = await openOnListing(MySizesPage, {
      market,
      remembers: { measures: { finger: 5.1 } },
    });
    await expect.poll(() => read('Rings')).toBe('52');

    await userEvent.selectOptions(field('Rings'), '54');

    expect(await screen.findByText('As you said')).toBeTruthy();
    expect(recall('usual-sizes')).toEqual({ ring: '54' });
  });

  it('says so where nothing comes in sizes', async () => {
    await openOnListing(MySizesPage, {});

    expect(
      await screen.findByRole('heading', {
        name: 'Nothing here comes in sizes',
      }),
    ).toBeTruthy();
  });

  const field = (name: string) =>
    screen.getByRole<HTMLSelectElement>('combobox', { name: new RegExp(name) });
  const read = (name: string) => field(name).value;
});
