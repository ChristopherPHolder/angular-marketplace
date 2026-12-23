import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { InstalledAppsStore } from '@marketplace/developers/installed-apps/data-access';
import { InstalledAppRepository } from '@marketplace/entities/installed-app/data-access';
import {
  InstalledAppRepositoryFake,
  installedAppMother,
} from '@marketplace/entities/installed-app/testing';
import { provideInstalledAppsFakes } from './provide-installed-apps-fakes';

describe(provideInstalledAppsFakes, () => {
  it('starts with a few installed apps', async () => {
    TestBed.configureTestingModule({
      providers: [provideInstalledAppsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(InstalledAppsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideInstalledAppsFakes({
          installedApps: [installedAppMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(InstalledAppRepositoryFake).getInstalledApps(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideInstalledAppsFakes()],
    });
    TestBed.inject(InstalledAppRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(InstalledAppRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
