import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { provideTaskRepositoryFake } from '@marketplace/entities/task/testing';
import { TodayStore } from './today-store';

describe(TodayStore, () => {
  it('lists again after something was removed', async () => {
    const { store, itemFake } = createStore();
    itemFake.setItems(itemMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(itemMother.build({ status: 'draft' }))).toContainEqual({
      value: 'review',
      label: 'Send for review',
    });
    expect(store.steps(itemMother.build({ status: 'retired' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, itemFake } = createStore();
    const item = itemMother.build({ status: 'draft' });
    itemFake.setItems([item]);

    await expect(store.move(item, 'review')).resolves.toMatchObject({
      status: 'review',
    });

    expect(itemFake.getItems()).toMatchObject([{ status: 'review' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideItemRepositoryFake(),
        provideTaskRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TodayStore),
      itemFake: TestBed.inject(ItemRepositoryFake),
    };
  }
});
