import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PartnerRepositoryFake,
  partnerMother,
  providePartnerRepositoryFake,
} from '@marketplace/entities/partner/testing';
import { PartnersStore } from './partners-store';

describe(PartnersStore, () => {
  it('lists again after something was removed', async () => {
    const { store, partnerFake } = createStore();
    partnerFake.setPartners(partnerMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, partnerFake } = createStore();
    partnerFake.setPartners(partnerMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePartnerRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PartnersStore),
      partnerFake: TestBed.inject(PartnerRepositoryFake),
    };
  }
});
