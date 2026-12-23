import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CoverRepositoryFake,
  coverMother,
  provideCoverRepositoryFake,
} from '@marketplace/entities/cover/testing';
import { provideNotificationRepositoryFake } from '@marketplace/entities/notification/testing';
import { RenewalsDeskStore } from './renewals-desk-store';

describe(RenewalsDeskStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, coverFake } = createStore();
    coverFake.setCovers(coverMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.covers(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.covers(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCoverRepositoryFake(),
        provideNotificationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RenewalsDeskStore),
      coverFake: TestBed.inject(CoverRepositoryFake),
    };
  }
});
