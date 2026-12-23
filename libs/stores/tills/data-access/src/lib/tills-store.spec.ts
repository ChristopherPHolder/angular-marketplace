import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideStoreRepositoryFake } from '@marketplace/entities/store/testing';
import {
  TillRepositoryFake,
  provideTillRepositoryFake,
  tillMother,
} from '@marketplace/entities/till/testing';
import { TillsStore } from './tills-store';

describe(TillsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, tillFake } = createStore();
    tillFake.setTills(tillMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(tillMother.build({ status: 'closed' }))).toContainEqual({
      value: 'open',
      label: 'Open again',
    });
  });

  it('takes a step', async () => {
    const { store, tillFake } = createStore();
    const till = tillMother.build({ status: 'closed' });
    tillFake.setTills([till]);

    await expect(store.move(till, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(tillFake.getTills()).toMatchObject([{ status: 'open' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('close-the-till', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'stores/tills/close-the-till',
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
        provideTillRepositoryFake(),
        provideStoreRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TillsStore),
      api: TestBed.inject(ApiClientFake),
      tillFake: TestBed.inject(TillRepositoryFake),
    };
  }
});
