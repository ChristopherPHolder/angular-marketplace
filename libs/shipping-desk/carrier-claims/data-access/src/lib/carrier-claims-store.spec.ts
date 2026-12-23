import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCarrierRepositoryFake } from '@marketplace/entities/carrier/testing';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { CarrierClaimsStore } from './carrier-claims-store';

describe(CarrierClaimsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, claimFake } = createStore();
    claimFake.setClaims(claimMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.claims(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.claims(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideClaimRepositoryFake(),
        provideCarrierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CarrierClaimsStore),
      claimFake: TestBed.inject(ClaimRepositoryFake),
    };
  }
});
