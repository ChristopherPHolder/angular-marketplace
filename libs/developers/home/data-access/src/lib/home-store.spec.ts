import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideApiRequestRepositoryFake } from '@marketplace/entities/api-request/testing';
import {
  AppRepositoryFake,
  appMother,
  provideAppRepositoryFake,
} from '@marketplace/entities/app/testing';
import { provideWebhookRepositoryFake } from '@marketplace/entities/webhook/testing';
import { HomeStore } from './home-store';

describe(HomeStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideAppRepositoryFake(),
        provideApiRequestRepositoryFake(),
        provideWebhookRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HomeStore),
      appFake: TestBed.inject(AppRepositoryFake),
    };
  }
});
