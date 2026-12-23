import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBusinessRuleRepositoryFake } from '@marketplace/entities/business-rule/testing';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { CrossSellStore } from './cross-sell-store';

describe(CrossSellStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, itemFake } = createStore();
    itemFake.setItems(itemMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.items(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.items(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideItemRepositoryFake(),
        provideBusinessRuleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CrossSellStore),
      itemFake: TestBed.inject(ItemRepositoryFake),
    };
  }
});
