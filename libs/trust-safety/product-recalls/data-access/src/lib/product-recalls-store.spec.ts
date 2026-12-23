import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  RecallRepositoryFake,
  provideRecallRepositoryFake,
  recallMother,
} from '@marketplace/entities/recall/testing';
import { ProductRecallsStore } from './product-recalls-store';

describe(ProductRecallsStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'notify-affected-buyers',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'trust-safety/product-recalls/notify-affected-buyers',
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
        provideRecallRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ProductRecallsStore),
      api: TestBed.inject(ApiClientFake),
      recallFake: TestBed.inject(RecallRepositoryFake),
    };
  }
});
