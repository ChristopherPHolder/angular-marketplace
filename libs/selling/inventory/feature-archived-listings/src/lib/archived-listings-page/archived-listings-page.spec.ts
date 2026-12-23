import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideInventoryFakes } from '@marketplace/selling/inventory/testing';
import { ArchivedListingsPage } from './archived-listings-page';

const rug = listingMother.build({
  id: 'demo:1',
  title: 'Striped rug',
  status: 'sold',
  views: 412,
});
const radio = listingMother.build({
  id: 'demo:2',
  title: 'Old radio',
  status: 'expired',
});

describe(ArchivedListingsPage, () => {
  it('makes a draft like the one that was sold, and goes on there', async () => {
    const fake = openPage([rug]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Sell another one' }),
    );

    await expect.poll(() => fake.getListings()).toHaveLength(2);
    const copy = fake.getListings().find(({ id }) => id !== rug.id);
    expect(copy).toMatchObject({ title: 'Striped rug', status: 'draft' });
    await expect
      .poll(() => decodeURIComponent(TestBed.inject(Router).url))
      .toBe(`/wheels/selling/editor/edit-a-listing/${copy?.id}`);
    expect(await fake.get(rug.id)).toMatchObject({ status: 'sold' });
  });

  it('puts one that ran out of time online again', async () => {
    const fake = openPage([radio]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Put online again' }),
    );

    await expect
      .poll(async () => (await fake.get(radio.id)).status)
      .toBe('live');
    expect(
      await screen.findByRole('heading', { name: 'Nothing in the archive' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('never offers to delete what was sold', async () => {
    openPage([rug]);

    await screen.findByRole('heading', { name: 'Striped rug' });

    expect(screen.queryByRole('button', { name: 'Delete' })).toBeNull();
  });

  function openPage(listings: readonly Listing[]) {
    TestBed.configureTestingModule({
      providers: [
        provideInventoryFakes({ listings }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ArchivedListingsPage);
    return TestBed.inject(ListingRepositoryFake);
  }
});
