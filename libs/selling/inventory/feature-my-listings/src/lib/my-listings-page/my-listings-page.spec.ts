import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Session } from '@marketplace/core/session/util';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideInventoryFakes } from '@marketplace/selling/inventory/testing';
import { MyListingsPage } from './my-listings-page';

const lamp = listingMother.build({
  id: 'demo:1',
  title: 'Harbour lamp',
  status: 'live',
  price: { amount: 80, currency: 'EUR' },
  quantity: 0,
  bids: 0,
});
const chair = listingMother.build({
  id: 'demo:2',
  title: 'Folding chair',
  status: 'paused',
  quantity: 3,
  bids: 0,
});

describe(MyListingsPage, () => {
  it('shows what is on offer, and what nobody can buy', async () => {
    openPage([
      lamp,
      chair,
      { ...chair, id: 'demo:3', title: 'Sold rug', status: 'sold' },
    ]);

    const row = await rowOf('Harbour lamp');

    expect(within(row).getByText('None left')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Sold rug')).toBeNull();
    expect(
      await screen.findByRole('button', { name: 'Paused 1' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('changes price and stock without leaving', async () => {
    const fake = openPage([lamp]);
    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Price and stock of Harbour lamp',
      }),
    );

    await retype('Price', '72.5');
    await retype('In stock', '6');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect.poll(() => screen.queryByText('€72.50')).not.toBeNull();
    expect(await fake.get('demo:1')).toMatchObject({
      price: { amount: 72.5, currency: 'EUR' },
      quantity: 6,
    });
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
  });

  it('puts a paused one online again', async () => {
    const fake = openPage([chair]);
    const row = await rowOf('Folding chair');

    await userEvent.click(
      within(row).getByRole('button', { name: 'Put online' }),
    );

    await expect
      .poll(async () => (await fake.get('demo:2')).status)
      .toBe('live');
  });

  it('leads to one change for all that are chosen', async () => {
    openPage([lamp, chair]);

    for (const name of ['Harbour lamp', 'Folding chair'])
      await userEvent.click(await screen.findByRole('checkbox', { name }));

    const link = screen.getByRole('link', {
      name: 'Change prices or stock of 2',
    });
    expect(link.getAttribute('href')).toBe(
      '/wheels/selling/inventory/bulk-edit?ids=demo:1,demo:2',
    );
  });

  it('only shows them to somebody who may not change anything', async () => {
    openPage([lamp], ['selling.inventory.view']);

    await rowOf('Harbour lamp');

    expect(screen.queryByRole('checkbox')).toBeNull();
    expect(screen.queryByRole('link', { name: 'Sell something' })).toBeNull();
  });

  const rowOf = async (name: string) => {
    const link = await screen.findByRole('link', { name });
    return link.closest('tr') as HTMLElement;
  };

  async function retype(name: string, text: string) {
    const field = screen.getByRole('spinbutton', { name });
    await userEvent.clear(field);
    await userEvent.type(field, text);
  }

  function openPage(
    listings: readonly Listing[],
    permissions?: readonly string[],
  ) {
    TestBed.configureTestingModule({
      providers: [provideInventoryFakes({ listings }), provideRouter([])],
    });
    if (permissions)
      TestBed.inject(Session).use({
        id: 'demo:1',
        name: 'Ada Buyer',
        permissions,
      });
    TestBed.createComponent(MyListingsPage);
    return TestBed.inject(ListingRepositoryFake);
  }
});
