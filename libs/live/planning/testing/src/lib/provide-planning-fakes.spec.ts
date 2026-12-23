import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { LiveShowRepository } from '@marketplace/entities/live-show/data-access';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import { PlanningStore } from '@marketplace/live/planning/data-access';
import { providePlanningFakes } from './provide-planning-fakes';

describe(providePlanningFakes, () => {
  it('starts with a few live shows', async () => {
    TestBed.configureTestingModule({
      providers: [providePlanningFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PlanningStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePlanningFakes({
          liveShows: [liveShowMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(LiveShowRepositoryFake).getLiveShows()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePlanningFakes()] });
    TestBed.inject(LiveShowRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LiveShowRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
