import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PolicyRepositoryFake,
  policyMother,
  providePolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';
import { provideSellerRepositoryFake } from '@marketplace/entities/seller/testing';
import { PolicyCenterStore } from './policy-center-store';

describe(PolicyCenterStore, () => {
  it('lists again after something was removed', async () => {
    const { store, policyFake } = createStore();
    policyFake.setPolicies(policyMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, policyFake } = createStore();
    policyFake.setPolicies(policyMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'acknowledge-a-policy',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'seller-success/policy-center/acknowledge-a-policy',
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
        providePolicyRepositoryFake(),
        provideSellerRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PolicyCenterStore),
      api: TestBed.inject(ApiClientFake),
      policyFake: TestBed.inject(PolicyRepositoryFake),
    };
  }
});
