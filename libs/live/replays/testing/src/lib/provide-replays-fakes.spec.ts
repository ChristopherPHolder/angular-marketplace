import { TestBed } from '@angular/core/testing';
import { LiveShowRepository } from '@marketplace/entities/live-show/data-access';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import { ReplaysStore } from '@marketplace/live/replays/data-access';
import { provideReplaysFakes } from './provide-replays-fakes';

describe(provideReplaysFakes, () => {
  it('starts with a few live shows', async () => {
    TestBed.configureTestingModule({ providers: [provideReplaysFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReplaysStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReplaysFakes({
          liveShows: [liveShowMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(LiveShowRepositoryFake).getLiveShows()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideReplaysFakes()] });
    TestBed.inject(LiveShowRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LiveShowRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
