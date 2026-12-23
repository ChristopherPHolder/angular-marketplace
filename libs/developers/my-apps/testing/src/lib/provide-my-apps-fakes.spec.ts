import { TestBed } from '@angular/core/testing';
import { MyAppsStore } from '@marketplace/developers/my-apps/data-access';
import { AppRepository } from '@marketplace/entities/app/data-access';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import { provideMyAppsFakes } from './provide-my-apps-fakes';

describe(provideMyAppsFakes, () => {
  it('starts with a few apps', async () => {
    TestBed.configureTestingModule({ providers: [provideMyAppsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MyAppsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideMyAppsFakes({ apps: [appMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(AppRepositoryFake).getApps()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideMyAppsFakes()] });
    TestBed.inject(AppRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AppRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
