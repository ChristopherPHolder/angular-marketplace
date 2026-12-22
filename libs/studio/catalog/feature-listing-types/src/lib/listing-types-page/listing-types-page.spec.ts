import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { ListingTypesPage } from './listing-types-page';

describe(ListingTypesPage, () => {
  it('makes a kind that starts with the questions of another', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Copy Sneaker' }),
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: /What it is called/ }),
      'Boots',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Make it' }));
    await save();

    await expect
      .poll(() => saved()?.['boots']?.attributes.map(({ name }) => name))
      .toEqual(['size', 'color']);
  });

  it('keeps a kind as long as somebody sells one', async () => {
    openPage();

    expect(await screen.findByText('2 listings')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Remove Sneaker' })).toBeNull();
  });

  it('removes one nobody sells', async () => {
    openPage(0);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Sneaker' }),
    );
    expect(
      await screen.findByText('Nothing can be sold here yet'),
    ).toBeTruthy();
    await save();

    await expect.poll(saved).toEqual({});
  });

  it('only shows them to people who may look', async () => {
    openPage(2, ['studio.catalog.view']);

    expect(await screen.findByRole('link', { name: 'Sneaker' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Add a kind' })).toBeNull();
  });

  const save = () =>
    userEvent.click(screen.getByRole('button', { name: 'Save the draft' }));
  const saved = () => TestBed.inject(StudioBackendFake).saved.catalog;

  function openPage(listings = 2, permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({ permissions }),
        provideListingRepositoryFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.inject(ListingRepositoryFake).setListings(
      listingMother.list(listings, { type: 'sneaker' }),
    );
    TestBed.createComponent(ListingTypesPage);
  }
});
