import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  RecallRepositoryFake,
  provideRecallRepositoryFake,
  recallMother,
} from '@marketplace/entities/recall/testing';
import { RecallsStore } from './recalls-store';

describe(RecallsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, recallFake } = createStore();
    recallFake.setRecalls(recallMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(recallMother.build({ status: 'draft' }))).toContainEqual(
      { value: 'open', label: 'Open again' },
    );
    expect(store.steps(recallMother.build({ status: 'done' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, recallFake } = createStore();
    const recall = recallMother.build({ status: 'draft' });
    recallFake.setRecalls([recall]);

    await expect(store.move(recall, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(recallFake.getRecalls()).toMatchObject([{ status: 'open' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRecallRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RecallsStore),
      recallFake: TestBed.inject(RecallRepositoryFake),
    };
  }
});
