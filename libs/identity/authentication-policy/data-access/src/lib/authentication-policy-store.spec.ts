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
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { AuthenticationPolicyStore } from './authentication-policy-store';

describe(AuthenticationPolicyStore, () => {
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

    expect(store.steps(policyMother.build({ status: 'draft' }))).toContainEqual(
      { value: 'review', label: 'Send for review' },
    );
    expect(store.steps(policyMother.build({ status: 'retired' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, policyFake } = createStore();
    const policy = policyMother.build({ status: 'draft' });
    policyFake.setPolicies([policy]);

    await expect(store.move(policy, 'review')).resolves.toMatchObject({
      status: 'review',
    });

    expect(policyFake.getPolicies()).toMatchObject([{ status: 'review' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'reset-a-second-factor',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'identity/authentication-policy/reset-a-second-factor',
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
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AuthenticationPolicyStore),
      api: TestBed.inject(ApiClientFake),
      policyFake: TestBed.inject(PolicyRepositoryFake),
    };
  }
});
