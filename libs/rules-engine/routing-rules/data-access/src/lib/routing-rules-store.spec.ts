import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
  provideBusinessRuleRepositoryFake,
} from '@marketplace/entities/business-rule/testing';
import { provideCaseRepositoryFake } from '@marketplace/entities/case/testing';
import { RoutingRulesStore } from './routing-rules-store';

describe(RoutingRulesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, businessRuleFake } = createStore();
    businessRuleFake.setBusinessRules(businessRuleMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, businessRuleFake } = createStore();
    businessRuleFake.setBusinessRules(businessRuleMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'write-a-routing-rule',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rules-engine/routing-rules/write-a-routing-rule',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/rules-engine/routing-rules/set-a-fallback-queue';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-a-fallback-queue'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-a-fallback-queue', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideBusinessRuleRepositoryFake(),
        provideCaseRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RoutingRulesStore),
      api: TestBed.inject(ApiClientFake),
      businessRuleFake: TestBed.inject(BusinessRuleRepositoryFake),
    };
  }
});
