import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { ShopfrontStore } from './shopfront-store';

describe(ShopfrontStore, () => {
  it('shows what was saved', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideSellerRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    const store = TestBed.inject(ShopfrontStore);
    TestBed.inject(SellerRepositoryFake).setSellers([
      sellerMother.build({ id: 'demo:1', city: 'Eastmere' }),
    ]);
    const own = TestBed.runInInjectionContext(() => store.own());
    await expect.poll(() => own.value()?.items[0].city).toBe('Eastmere');

    await store.save('demo:1', { city: 'Northfield' });

    await expect.poll(() => own.value()?.items[0].city).toBe('Northfield');
  });
});
