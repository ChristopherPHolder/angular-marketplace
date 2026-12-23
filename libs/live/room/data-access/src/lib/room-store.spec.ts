import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  LiveShowRepositoryFake,
  liveShowMother,
  provideLiveShowRepositoryFake,
} from '@marketplace/entities/live-show/testing';
import { RoomStore } from './room-store';

describe(RoomStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, liveShowFake } = createStore();
    liveShowFake.setLiveShows(liveShowMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideLiveShowRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RoomStore),
      liveShowFake: TestBed.inject(LiveShowRepositoryFake),
    };
  }
});
