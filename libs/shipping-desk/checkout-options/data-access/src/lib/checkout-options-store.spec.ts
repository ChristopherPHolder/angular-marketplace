import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
  provideBusinessRuleRepositoryFake,
} from '@marketplace/entities/business-rule/testing';
import { provideCarrierRepositoryFake } from '@marketplace/entities/carrier/testing';
import { CheckoutOptionsStore } from './checkout-options-store';

describe(CheckoutOptionsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, businessRuleFake } = createStore();
    businessRuleFake.setBusinessRules(businessRuleMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.businessRules(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.businessRules(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBusinessRuleRepositoryFake(),
        provideCarrierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CheckoutOptionsStore),
      businessRuleFake: TestBed.inject(BusinessRuleRepositoryFake),
    };
  }
});
