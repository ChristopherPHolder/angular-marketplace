import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  ReleaseRepositoryFake,
  provideReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import { LaunchControlStore } from './launch-control-store';

describe(LaunchControlStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, releaseFake } = createStore();
    releaseFake.setReleases(releaseMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.releases(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.releases(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideReleaseRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LaunchControlStore),
      releaseFake: TestBed.inject(ReleaseRepositoryFake),
    };
  }
});
