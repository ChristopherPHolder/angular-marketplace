import { TestBed } from '@angular/core/testing';
import { LiveShowRepository } from '@marketplace/entities/live-show/data-access';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import { ShowsStore } from '@marketplace/live/shows/data-access';
import { provideShowsFakes } from './provide-shows-fakes';

describe(provideShowsFakes, () => {
  it('starts with a few live shows', async () => {
    TestBed.configureTestingModule({ providers: [provideShowsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ShowsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideShowsFakes({
          liveShows: [liveShowMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(LiveShowRepositoryFake).getLiveShows()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideShowsFakes()] });
    TestBed.inject(LiveShowRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LiveShowRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
