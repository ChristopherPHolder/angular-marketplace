import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { openOnListing, wordsOf } from '@marketplace/product/basics/testing';
import { FindMySizePage } from './find-my-size-page';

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
const JACKET = kind(
  'Jackets',
  [
    { name: 'size', label: 'Size' },
    { name: 'uk', label: 'UK' },
    { name: 'chest', label: 'Chest', unit: 'cm' },
    { name: 'waist', label: 'Waist', unit: 'cm' },
  ],
  ['S | 36 | 86-94 | 70-78', 'M | 38 | 94-102 | 78-86'],
);
const HELMET = kind(
  'Helmets',
  [
    { name: 'size', label: 'Size' },
    { name: 'head', label: 'Head', unit: 'cm' },
  ],
  ['M | 55-59'],
);

describe(FindMySizePage, () => {
  it('asks one thing after the other, and goes back to the listing', async () => {
    await openOnListing(FindMySizePage, {
      market: { catalog: { jacket: JACKET, helmet: HELMET } },
      query: '?kind=jacket&for=demo:7',
    });
    expect((await screen.findByRole('status')).textContent?.trim()).toBe(
      'Measure 1 of 2',
    );

    await userEvent.type(field('Chest'), '98{Tab}');
    await press('Next');
    await screen.findByRole('textbox', { name: /^Waist/ });
    await press('Skip this one');

    await expect
      .poll(() => wordsOf(screen.getByRole('status')))
      .toBe('Take size M UK 38');
    expect(
      screen
        .getByRole('link', { name: 'Back to the listing' })
        .getAttribute('href'),
    ).toBe('/things/listing/details/demo:7');
  });

  it('asks what for where several things come in sizes', async () => {
    const { address } = await openOnListing(FindMySizePage, {
      market: { catalog: { jacket: JACKET, helmet: HELMET } },
    });

    await press('Helmets');

    expect(await screen.findByRole('textbox', { name: /^Head/ })).toBeTruthy();
    await expect.poll(address).toContain('kind=helmet');
  });

  it('needs one measure at least', async () => {
    await openOnListing(FindMySizePage, {
      market: { catalog: { helmet: HELMET } },
    });

    await press('Skip this one');

    expect(
      await screen.findByText('We need one measure at least'),
    ).toBeTruthy();
    await press('Measure again');
    expect(await screen.findByRole('textbox', { name: /^Head/ })).toBeTruthy();
  });

  const field = (name: string) =>
    screen.getByRole('textbox', { name: new RegExp(`^${name}`) });
  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));
});
