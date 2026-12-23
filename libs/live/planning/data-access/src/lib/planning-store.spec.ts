import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  LiveShowRepositoryFake,
  liveShowMother,
  provideLiveShowRepositoryFake,
} from '@marketplace/entities/live-show/testing';
import { PlanningStore } from './planning-store';

describe(PlanningStore, () => {
  it('lists again after something was removed', async () => {
    const { store, liveShowFake } = createStore();
    liveShowFake.setLiveShows(liveShowMother.list(3));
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
      store.steps(liveShowMother.build({ status: 'scheduled' })),
    ).toContainEqual({ value: 'cancelled', label: 'Cancel', isFinal: true });
    expect(store.steps(liveShowMother.build({ status: 'live' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, liveShowFake } = createStore();
    const liveShow = liveShowMother.build({ status: 'scheduled' });
    liveShowFake.setLiveShows([liveShow]);

    await expect(store.move(liveShow, 'cancelled')).resolves.toMatchObject({
      status: 'cancelled',
    });

    expect(liveShowFake.getLiveShows()).toMatchObject([
      { status: 'cancelled' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('show-script', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'live/planning/show-script',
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
        provideLiveShowRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PlanningStore),
      api: TestBed.inject(ApiClientFake),
      liveShowFake: TestBed.inject(LiveShowRepositoryFake),
    };
  }
});
