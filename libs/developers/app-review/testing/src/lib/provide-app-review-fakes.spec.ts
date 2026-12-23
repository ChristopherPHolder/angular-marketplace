import { TestBed } from '@angular/core/testing';
import { AppReviewStore } from '@marketplace/developers/app-review/data-access';
import { AppRepository } from '@marketplace/entities/app/data-access';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import { provideAppReviewFakes } from './provide-app-review-fakes';

describe(provideAppReviewFakes, () => {
  it('starts with a few apps', async () => {
    TestBed.configureTestingModule({ providers: [provideAppReviewFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AppReviewStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAppReviewFakes({ apps: [appMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(AppRepositoryFake).getApps()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAppReviewFakes()] });
    TestBed.inject(AppRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AppRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
