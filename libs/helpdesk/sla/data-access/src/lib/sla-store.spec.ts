import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCaseRepositoryFake } from '@marketplace/entities/case/testing';
import {
  PolicyRepositoryFake,
  policyMother,
  providePolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';
import { SlaStore } from './sla-store';

describe(SlaStore, () => {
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
      store.steps(policyMother.build({ status: 'review' })),
    ).toContainEqual({ value: 'published', label: 'Publish' });
    expect(store.steps(policyMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, policyFake } = createStore();
    const policy = policyMother.build({ status: 'review' });
    policyFake.setPolicies([policy]);

    await expect(store.move(policy, 'published')).resolves.toMatchObject({
      status: 'published',
    });

    expect(policyFake.getPolicies()).toMatchObject([{ status: 'published' }]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/helpdesk/sla/set-business-hours';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-business-hours'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-business-hours', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePolicyRepositoryFake(),
        provideCaseRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SlaStore),
      api: TestBed.inject(ApiClientFake),
      policyFake: TestBed.inject(PolicyRepositoryFake),
    };
  }
});
