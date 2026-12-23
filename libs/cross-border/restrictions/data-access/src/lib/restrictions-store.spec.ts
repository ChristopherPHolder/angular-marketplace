import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCategoryRepositoryFake } from '@marketplace/entities/category/testing';
import {
  PolicyRepositoryFake,
  policyMother,
  providePolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';
import { RestrictionsStore } from './restrictions-store';

describe(RestrictionsStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(policyMother.build({ status: 'published' })),
    ).toContainEqual({ value: 'retired', label: 'Retire' });
    expect(store.steps(policyMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, policyFake } = createStore();
    const policy = policyMother.build({ status: 'published' });
    policyFake.setPolicies([policy]);

    await expect(store.move(policy, 'retired')).resolves.toMatchObject({
      status: 'retired',
    });

    expect(policyFake.getPolicies()).toMatchObject([{ status: 'retired' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'add-a-restriction',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'cross-border/restrictions/add-a-restriction',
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
        provideCategoryRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RestrictionsStore),
      api: TestBed.inject(ApiClientFake),
      policyFake: TestBed.inject(PolicyRepositoryFake),
    };
  }
});
