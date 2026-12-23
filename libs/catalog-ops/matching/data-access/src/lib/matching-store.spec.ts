import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { MatchingStore } from './matching-store';

describe(MatchingStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('confirm-a-match', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'catalog-ops/matching/confirm-a-match',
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
        provideItemRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(MatchingStore),
      api: TestBed.inject(ApiClientFake),
      itemFake: TestBed.inject(ItemRepositoryFake),
    };
  }
});
