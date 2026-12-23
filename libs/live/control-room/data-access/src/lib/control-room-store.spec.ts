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
import { ControlRoomStore } from './control-room-store';

describe(ControlRoomStore, () => {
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
    ).toContainEqual({ value: 'live', label: 'Put it online' });
    expect(store.steps(liveShowMother.build({ status: 'ended' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, liveShowFake } = createStore();
    const liveShow = liveShowMother.build({ status: 'scheduled' });
    liveShowFake.setLiveShows([liveShow]);

    await expect(store.move(liveShow, 'live')).resolves.toMatchObject({
      status: 'live',
    });

    expect(liveShowFake.getLiveShows()).toMatchObject([{ status: 'live' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('camera-check', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'live/control-room/camera-check',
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
      store: TestBed.inject(ControlRoomStore),
      api: TestBed.inject(ApiClientFake),
      liveShowFake: TestBed.inject(LiveShowRepositoryFake),
    };
  }
});
