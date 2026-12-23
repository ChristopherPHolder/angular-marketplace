import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCategoryRepositoryFake } from '@marketplace/entities/category/testing';
import {
  PolicyRepositoryFake,
  policyMother,
  providePolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';
import { RestrictionsStore } from './restrictions-store';

describe(RestrictionsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, policyFake } = createStore();
    policyFake.setPolicies(policyMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.policies(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.policies(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePolicyRepositoryFake(),
        provideCategoryRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RestrictionsStore),
      policyFake: TestBed.inject(PolicyRepositoryFake),
    };
  }
});
