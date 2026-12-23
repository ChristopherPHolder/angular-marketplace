import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { openOnListing, wordsOfAll } from '@marketplace/product/basics/testing';
import { MyThingsPage } from './my-things-page';

const market = {
  things: {
    boat: {
      label: 'Boat',
      attributes: [
        { name: 'length', label: 'Length', type: 'number' },
        { name: 'hull', label: 'Hull', type: 'text' },
      ],
    },
    dog: {
      label: 'Dog',
      attributes: [{ name: 'breed', label: 'Breed', type: 'text' }],
    },
  },
};
const ANNA = { id: '1', kind: 'boat', name: 'Anna', says: { hull: 'Steel' } };
const BEA = { id: '2', kind: 'boat', name: 'Bea', says: { hull: 'Oak' } };
const DOG = { id: '3', kind: 'dog', name: '', says: { breed: 'Beagle' } };

describe(MyThingsPage, () => {
  it('sorts things by kind, and says which one is compared', async () => {
    const { recall } = await openPage([ANNA, DOG, BEA]);
    await expect
      .poll(() => readNames())
      .toEqual(['Boat', 'Anna', 'Bea', 'Dog', 'Beagle']);
    expect(screen.getAllByText('We compare with this one')).toHaveLength(1);

    await userEvent.click(
      screen.getByRole('button', { name: 'Compare with Bea from now on' }),
    );

    await expect
      .poll(() => readNames())
      .toEqual(['Boat', 'Bea', 'Anna', 'Dog', 'Beagle']);
    expect(recall('things')).toMatchObject([
      { id: '2' },
      { id: '1' },
      { id: '3' },
    ]);
  });

  it('gives back what was removed by mistake, as it was filled in', async () => {
    const { recall } = await openPage([DOG]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Beagle' }),
    );
    expect(
      await screen.findByRole('heading', { name: 'Nothing here yet' }),
    ).toBeInstanceOf(HTMLElement);
    await userEvent.click(
      within(screen.getByRole('status')).getByRole('button', { name: 'Undo' }),
    );

    await expect.poll(() => recall('things')).toEqual([DOG]);
  });

  it('looks for something for it', async () => {
    await openPage([ANNA]);

    const find = await screen.findByRole('link', {
      name: 'Find something for Anna',
    });

    await expect
      .poll(() => find.getAttribute('href'))
      .toMatch(/results\?q=Steel$/);
  });

  const openPage = (things: readonly unknown[]) =>
    openOnListing(MyThingsPage, { market, remembers: { things } });

  const readNames = () => wordsOfAll(screen.queryAllByRole('heading').slice(1));
});
