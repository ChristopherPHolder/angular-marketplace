import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { SessionLoader } from '@marketplace/core/session/data-access';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { Session } from '@marketplace/core/session/util';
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

  it('opens it at once where nobody has to look at it', async () => {
    const { store, api } = createStore({
      selling: { shops: { review: false } },
    });
    api.onPost('markets/wheels/areas/selling/shops', { id: 'demo:7' });
    api.onPut('session/companies/current', {
      id: 'demo:1',
      name: 'Ada',
      organization: 'Pier 9',
      permissions: [],
    });

    await store.apply({ name: 'Pier 9', kind: 'private', city: 'Port Alder' });

    expect(TestBed.inject(Session).user()?.organization).toBe('Pier 9');
  });

  function createStore(configuration: Partial<MarketConfiguration> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', ...configuration }),
        provideApiClientFake(),
        SessionLoader,
        provideSignedInUser({ id: 'demo:1', name: 'Ada', permissions: [] }),
        provideSellerRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(OnboardingStore),
      sellers: TestBed.inject(SellerRepositoryFake),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
