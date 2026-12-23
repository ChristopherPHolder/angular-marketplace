import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideRepricingFakes } from '@marketplace/selling/repricing/testing';
import { PriceSuggestionsPage } from './price-suggestions-page';

const AREA = 'markets/wheels/areas/selling';
const lamp = (id: string, title: string, amount: number) =>
  listingMother.build({
    id,
    title,
    status: 'live',
    saleMode: 'fixed-price',
    bids: 0,
    categoryId: 'demo:lamps',
    price: { amount, currency: 'EUR' },
    previousPrice: undefined,
  });

describe(PriceSuggestionsPage, () => {
  it('says why, and changes it with one click', async () => {
    const { fake } = openPage(115);
    expect(
      await screen.findByText('Costs 28 percent more than similar things'),
    ).toBeInstanceOf(HTMLElement);

    await press('Change the price of Harbour lamp');

    expect(await screen.findByText('Prices changed: 1')).toBeInstanceOf(
      HTMLElement,
    );
    expect(fake.getListings()).toMatchObject([
      { price: { amount: 93 }, previousPrice: { amount: 115 } },
    ]);
  });

  it('takes a price of their own', async () => {
    const { fake } = openPage(115);
    const price = await screen.findByRole('spinbutton', { name: /New price/ });

    await userEvent.clear(price);
    await userEvent.type(price, '99');
    await press('Change the price of Harbour lamp');

    await expect
      .poll(() => fake.getListings())
      .toMatchObject([{ price: { amount: 99 } }]);
  });

  it('is quiet about what somebody wants to leave', async () => {
    openPage(115);

    await press('Leave the price of Harbour lamp');

    expect(await screen.findByText('Your prices are fine')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage(amount: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideRepricingFakes({
          listings: [lamp('demo:1', 'Harbour lamp', amount)],
        }),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake)
      .onGet(`${AREA}/pricing-rules`, [])
      .onGet(`${AREA}/market-prices`, {
        'demo:lamps': { low: 80, middle: 90, high: 100, count: 8 },
      });
    TestBed.createComponent(PriceSuggestionsPage);
    return { fake: TestBed.inject(ListingRepositoryFake) };
  }
});
