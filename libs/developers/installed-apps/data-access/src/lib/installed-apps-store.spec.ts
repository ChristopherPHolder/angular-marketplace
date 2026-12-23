import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAppRepositoryFake } from '@marketplace/entities/app/testing';
import {
  InstalledAppRepositoryFake,
  installedAppMother,
  provideInstalledAppRepositoryFake,
} from '@marketplace/entities/installed-app/testing';
import { InstalledAppsStore } from './installed-apps-store';

describe(InstalledAppsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, installedAppFake } = createStore();
    installedAppFake.setInstalledApps(installedAppMother.list(3));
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
      store.steps(installedAppMother.build({ status: 'active' })),
    ).toContainEqual({ value: 'paused', label: 'Pause' });
    expect(
      store.steps(installedAppMother.build({ status: 'removed' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, installedAppFake } = createStore();
    const installedApp = installedAppMother.build({ status: 'active' });
    installedAppFake.setInstalledApps([installedApp]);

    await expect(store.move(installedApp, 'paused')).resolves.toMatchObject({
      status: 'paused',
    });

    expect(installedAppFake.getInstalledApps()).toMatchObject([
      { status: 'paused' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideInstalledAppRepositoryFake(),
        provideAppRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(InstalledAppsStore),
      installedAppFake: TestBed.inject(InstalledAppRepositoryFake),
    };
  }
});
