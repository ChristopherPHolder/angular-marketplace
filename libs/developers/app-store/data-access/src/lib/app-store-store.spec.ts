import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AppRepositoryFake,
  appMother,
  provideAppRepositoryFake,
} from '@marketplace/entities/app/testing';
import { provideInstalledAppRepositoryFake } from '@marketplace/entities/installed-app/testing';
import { AppStoreStore } from './app-store-store';

describe(AppStoreStore, () => {
  it('lists again after something was removed', async () => {
    const { store, appFake } = createStore();
    appFake.setApps(appMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, appFake } = createStore();
    appFake.setApps(appMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('install-an-app', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'developers/app-store/install-an-app',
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
        provideAppRepositoryFake(),
        provideInstalledAppRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AppStoreStore),
      api: TestBed.inject(ApiClientFake),
      appFake: TestBed.inject(AppRepositoryFake),
    };
  }
});
