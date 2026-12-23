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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(partnerMother.build({ status: 'applied' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(store.steps(partnerMother.build({ status: 'ended' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, partnerFake } = createStore();
    const partner = partnerMother.build({ status: 'applied' });
    partnerFake.setPartners([partner]);

    await expect(store.move(partner, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(partnerFake.getPartners()).toMatchObject([{ status: 'active' }]);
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
