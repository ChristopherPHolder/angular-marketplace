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
import { provideDeliveryAreaRepositoryFake } from '@marketplace/entities/delivery-area/testing';
import { TerritoryRulesStore } from './territory-rules-store';

describe(TerritoryRulesStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(businessRuleMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'testing', label: 'Try it out' });
  });

  it('takes a step', async () => {
    const { store, businessRuleFake } = createStore();
    const businessRule = businessRuleMother.build({ status: 'draft' });
    businessRuleFake.setBusinessRules([businessRule]);

    await expect(store.move(businessRule, 'testing')).resolves.toMatchObject({
      status: 'testing',
    });

    expect(businessRuleFake.getBusinessRules()).toMatchObject([
      { status: 'testing' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'grant-a-territory',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'wholesale/territory-rules/grant-a-territory',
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
        provideBusinessRuleRepositoryFake(),
        provideDeliveryAreaRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TerritoryRulesStore),
      api: TestBed.inject(ApiClientFake),
      businessRuleFake: TestBed.inject(BusinessRuleRepositoryFake),
    };
  }
});
