import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { newRule } from '@marketplace/selling/repricing/util';
import { RepricingStore } from './repricing-store';

const lamp = listingMother.build({
  id: 'demo:1',
  status: 'live',
  saleMode: 'fixed-price',
  price: { amount: 100, currency: 'EUR' },
  previousPrice: undefined,
});

describe(RepricingStore, () => {
  it('keeps the price from before when something gets cheaper', async () => {
    const { store, listings } = openStore();

    await store.changePrice(lamp, 90);

    expect(listings.getListings()).toMatchObject([
      { price: { amount: 90 }, previousPrice: { amount: 100 } },
    ]);
  });

  it('looks again after rules were saved, as they changed prices', async () => {
    const { store, listings } = openStore();
    const mine = TestBed.runInInjectionContext(() => store.listings());
    await expect.poll(() => mine.value()).toHaveLength(1);

    listings.setListings([{ ...lamp, price: { amount: 80, currency: 'EUR' } }]);
    await store.saveRules([{ ...newRule('r1'), name: 'Follow' }]);

    await expect
      .poll(() => mine.value())
      .toMatchObject([{ price: { amount: 80 } }]);
  });

  function openStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPut(
      'markets/wheels/areas/selling/pricing-rules',
      ({ body }) => body,
    );
    const listings = TestBed.inject(ListingRepositoryFake);
    listings.setListings([lamp]);
    return { store: TestBed.inject(RepricingStore), listings };
  }
});
