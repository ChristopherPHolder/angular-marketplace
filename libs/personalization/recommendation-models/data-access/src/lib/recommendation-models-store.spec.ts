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
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { RecommendationModelsStore } from './recommendation-models-store';

describe(RecommendationModelsStore, () => {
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

    await store.send('exclude-items', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'personalization/recommendation-models/exclude-items',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/personalization/recommendation-models/configure-a-strategy';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('configure-a-strategy'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('configure-a-strategy', { name: 'Orchard' });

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
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RecommendationModelsStore),
      api: TestBed.inject(ApiClientFake),
      businessRuleFake: TestBed.inject(BusinessRuleRepositoryFake),
    };
  }
});
