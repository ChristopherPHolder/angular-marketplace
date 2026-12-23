import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { ApprovalsStore } from './approvals-store';

describe(ApprovalsStore, () => {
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

    expect(store.steps(itemMother.build({ status: 'review' }))).toContainEqual({
      value: 'approved',
      label: 'Approve',
    });
    expect(store.steps(itemMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, itemFake } = createStore();
    const item = itemMother.build({ status: 'review' });
    itemFake.setItems([item]);

    await expect(store.move(item, 'approved')).resolves.toMatchObject({
      status: 'approved',
    });

    expect(itemFake.getItems()).toMatchObject([{ status: 'approved' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ApprovalsStore),
      itemFake: TestBed.inject(ItemRepositoryFake),
    };
  }
});
