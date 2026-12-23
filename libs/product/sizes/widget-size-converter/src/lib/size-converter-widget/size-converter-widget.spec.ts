import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { SizeConverterWidget } from './size-converter-widget';

const sizes = (columns: readonly object[], standard: readonly string[]) => ({
  'size-table': { type: 'table', settings: { columns, standard } },
});
const SHOES = sizes(
  [
    { name: 'eu', label: 'EU' },
    { name: 'uk', label: 'UK' },
    { name: 'us', label: 'US' },
    { name: 'foot', label: 'Foot', unit: 'cm' },
  ],
  ['41 | 7 | 8 | 26', '42 | 8 | 9 | 26.7'],
);

describe(SizeConverterWidget, () => {
  it('starts with this pair, and says it the way somebody at home does', async () => {
    mountOnListing(SizeConverterWidget, {
      says: { size: '42' },
      fields: SHOES,
    });
    await expect.poll(readOthers).toEqual(['UK 8', 'US 9', 'Foot 26.7 cm']);

    await userEvent.selectOptions(choose('You think in'), 'us');
    expect(choose('Size').selectedOptions[0].text.trim()).toBe('9');
    await userEvent.selectOptions(choose('Size'), '41');

    await expect.poll(readOthers).toEqual(['EU 41', 'UK 7', 'Foot 26 cm']);
  });

  it('keeps the size of a ring for the next one, or forgets it', async () => {
    const { recall } = mountOnListing(SizeConverterWidget, {
      fields: sizes(
        [
          { name: 'eu', label: 'EU' },
          { name: 'us', label: 'US' },
        ],
        ['50 | 5 1/4', '52 | 6'],
      ),
    });
    await expect.poll(readOthers).toEqual(['US 5 1/4']);
    expect(screen.queryByLabelText('You think in')).toBeNull();
    await userEvent.selectOptions(choose('Size'), '52');

    await userEvent.click(
      screen.getByRole('button', { name: 'Keep it as my usual size' }),
    );
    expect(recall('usual-sizes')).toEqual({ thing: '52' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'This is your usual size' }),
    );
    expect(recall('usual-sizes')).toEqual({});
  });

  it('gives its place back where sizes have one name', async () => {
    const { host } = mountOnListing(SizeConverterWidget, {
      fields: sizes(
        [
          { name: 'size', label: 'Size' },
          { name: 'head', label: 'Head', unit: 'cm' },
        ],
        ['M | 56-58'],
      ),
    });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const choose = (label: string) =>
    screen.getByRole<HTMLSelectElement>('combobox', { name: label });
  const readOthers = () =>
    wordsOfAll(
      screen.queryAllByRole('term').flatMap((term) => term.parentElement ?? []),
    );
});
