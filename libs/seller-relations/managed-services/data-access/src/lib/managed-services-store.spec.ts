import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PartnerRepositoryFake,
  partnerMother,
  providePartnerRepositoryFake,
} from '@marketplace/entities/partner/testing';
import { provideQuoteRepositoryFake } from '@marketplace/entities/quote/testing';
import { ManagedServicesStore } from './managed-services-store';

describe(ManagedServicesStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'list-a-service-provider',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'seller-relations/managed-services/list-a-service-provider',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePartnerRepositoryFake(),
        provideQuoteRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ManagedServicesStore),
      api: TestBed.inject(ApiClientFake),
      partnerFake: TestBed.inject(PartnerRepositoryFake),
    };
  }
});
