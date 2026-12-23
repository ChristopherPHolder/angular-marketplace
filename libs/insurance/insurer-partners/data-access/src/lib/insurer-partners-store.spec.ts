import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideContractRepositoryFake } from '@marketplace/entities/contract/testing';
import {
  PartnerRepositoryFake,
  partnerMother,
  providePartnerRepositoryFake,
} from '@marketplace/entities/partner/testing';
import { InsurerPartnersStore } from './insurer-partners-store';

describe(InsurerPartnersStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, partnerFake } = createStore();
    partnerFake.setPartners(partnerMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.partners(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.partners(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePartnerRepositoryFake(),
        provideContractRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(InsurerPartnersStore),
      partnerFake: TestBed.inject(PartnerRepositoryFake),
    };
  }
});
