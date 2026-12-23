import { TestBed } from '@angular/core/testing';
import { LiveShowRepository } from '@marketplace/entities/live-show/data-access';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import { HomeStore } from '@marketplace/live/home/data-access';
import { provideHomeFakes } from './provide-home-fakes';

describe(provideHomeFakes, () => {
  it('starts with a few live shows', async () => {
    TestBed.configureTestingModule({ providers: [provideHomeFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(HomeStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({
          liveShows: [liveShowMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(LiveShowRepositoryFake).getLiveShows()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideHomeFakes()] });
    TestBed.inject(LiveShowRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LiveShowRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
