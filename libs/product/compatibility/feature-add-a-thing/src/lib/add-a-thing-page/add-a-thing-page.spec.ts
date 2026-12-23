import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { openOnListing } from '@marketplace/product/basics/testing';
import { AddAThingPage } from './add-a-thing-page';

const PRINTER = {
  label: 'Printer',
  attributes: [{ name: 'model', label: 'Model', type: 'text', required: true }],
};
const DOG = {
  label: 'Dog',
  attributes: [{ name: 'weight', label: 'Weight', type: 'number' }],
};

describe(AddAThingPage, () => {
  it('keeps a printer, and goes back to the ink somebody looked at', async () => {
    const { address, recall } = await openOnListing(AddAThingPage, {
      market: { things: { printer: PRINTER } },
      query: '?for=demo:7',
    });

    await userEvent.type(await screen.findByLabelText(/^Model/), 'Inkra 40');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect.poll(address).toBe('/things/listing/details/demo:7');
    expect(recall('things')).toEqual([
      {
        id: expect.any(String),
        kind: 'printer',
        name: '',
        says: { model: 'Inkra 40' },
      },
    ]);
  });

  it('asks which kind first, where there are several', async () => {
    await openOnListing(AddAThingPage, {
      market: { things: { printer: PRINTER, dog: DOG } },
    });
    const dog = await screen.findByRole('button', { name: 'Dog' });
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();

    await userEvent.click(dog);

    expect(await screen.findByLabelText(/^Weight/)).toBeInstanceOf(HTMLElement);
    expect(dog.getAttribute('aria-pressed')).toBe('true');
  });

  it('changes one that is known already', async () => {
    const { address, recall } = await openOnListing(AddAThingPage, {
      market: { things: { printer: PRINTER, dog: DOG } },
      query: '?thing=1',
      remembers: {
        things: [
          { id: '1', kind: 'printer', name: 'Office', says: { model: 'A' } },
        ],
      },
    });
    const name = await screen.findByLabelText(/^What do you call it/);
    await expect.poll(() => (name as HTMLInputElement).value).toBe('Office');

    await userEvent.type(name, ' upstairs');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect.poll(address).toBe('/things/product/compatibility');
    expect(recall('things')).toMatchObject([
      { id: '1', name: 'Office upstairs', says: { model: 'A' } },
    ]);
  });
});
