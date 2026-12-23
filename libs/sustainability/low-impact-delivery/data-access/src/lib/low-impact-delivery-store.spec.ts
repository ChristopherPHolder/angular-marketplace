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
import { provideCarrierRepositoryFake } from '@marketplace/entities/carrier/testing';
import { LowImpactDeliveryStore } from './low-impact-delivery-store';

describe(LowImpactDeliveryStore, () => {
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
    ).toContainEqual({ value: 'off', label: 'Switch off' });
    expect(store.steps(businessRuleMother.build({ status: 'off' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, businessRuleFake } = createStore();
    const businessRule = businessRuleMother.build({ status: 'draft' });
    businessRuleFake.setBusinessRules([businessRule]);

    await expect(store.move(businessRule, 'off')).resolves.toMatchObject({
      status: 'off',
    });

    expect(businessRuleFake.getBusinessRules()).toMatchObject([
      { status: 'off' },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/sustainability/low-impact-delivery/reward-slower-delivery';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('reward-slower-delivery'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('reward-slower-delivery', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideCarrierRepositoryFake(),
        provideBusinessRuleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LowImpactDeliveryStore),
      api: TestBed.inject(ApiClientFake),
      businessRuleFake: TestBed.inject(BusinessRuleRepositoryFake),
    };
  }
});
