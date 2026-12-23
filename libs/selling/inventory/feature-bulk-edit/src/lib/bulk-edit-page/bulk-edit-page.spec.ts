import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideInventoryFakes } from '@marketplace/selling/inventory/testing';
import { BulkEditPage } from './bulk-edit-page';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const listing = (id: string, title: string, amount: number, bids = 0) =>
  listingMother.build({
    id,
    title,
    status: 'live',
    price: euros(amount),
    previousPrice: undefined,
    saleMode: bids ? 'auction' : 'fixed-price',
    bids,
    quantity: 5,
  });
const lamp = listing('demo:1', 'Harbour lamp', 80);
const clock = listing('demo:2', 'Station clock', 200, 4);

describe(BulkEditPage, () => {
  it('shows new prices before it changes any, and leaves out what has bids', async () => {
    const fake = await openPage('?ids=demo:1,demo:2');

    await userEvent.click(await priceRadio('By percent'));

    expect(await screen.findByText('€72')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Somebody has bid on it')).toBeInstanceOf(
      HTMLElement,
    );
    expect(await priceOf(fake, 'demo:1')).toBe(80);
  });

  it('changes them all, and takes it back', async () => {
    const fake = await openPage('?ids=demo:1,demo:2');
    await userEvent.click(await priceRadio('By percent'));

    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply to 1' }),
    );

    expect(await screen.findByText(/Done for 1\./)).toBeInstanceOf(HTMLElement);
    expect(await priceOf(fake, 'demo:1')).toBe(72);
    expect(await priceOf(fake, 'demo:2')).toBe(200);

    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));

    await expect.poll(() => priceOf(fake, 'demo:1')).toBe(80);
  });

  it('lets somebody choose here, too', async () => {
    await openPage('');

    await userEvent.click(
      await screen.findByRole('checkbox', { name: /Harbour lamp/ }),
    );

    expect(await screen.findByRole('table', { name: '' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen.getByRole('button', { name: 'Nothing to change yet' }),
    ).toHaveProperty('disabled', true);
  });

  const priceRadio = async (name: string) =>
    (await screen.findAllByRole('radio', { name }))[0];
  const priceOf = async (fake: ListingRepositoryFake, id: string) =>
    (await fake.get(id)).price.amount;

  async function openPage(query: string) {
    TestBed.configureTestingModule({
      providers: [
        provideInventoryFakes({ listings: [lamp, clock] }),
        provideRouter([{ path: '**', component: BulkEditPage }]),
      ],
    });
    await RouterTestingHarness.create(`/wheels/bulk-edit${query}`);
    return TestBed.inject(ListingRepositoryFake);
  }
});
