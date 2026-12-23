import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { OnboardingStore } from './onboarding-store';

describe(OnboardingStore, () => {
  it('finds the shop of whoever is here, once they asked for one', async () => {
    const { store, sellers } = createStore();
    sellers.setSellers([sellerMother.build({ userId: 'demo:9' })]);
    const own = TestBed.runInInjectionContext(() => store.own());
    await expect.poll(() => own.value()?.total).toBe(0);

    await store.apply({ name: 'Pier 9', kind: 'private', city: 'Port Alder' });

    await expect
      .poll(() => own.value()?.items)
      .toMatchObject([{ name: 'Pier 9', userId: 'demo:1', status: 'pending' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSignedInUser({ id: 'demo:1', name: 'Ada', permissions: [] }),
        provideSellerRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(OnboardingStore),
      sellers: TestBed.inject(SellerRepositoryFake),
    };
  }
});
