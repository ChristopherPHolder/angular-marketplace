import { TestBed } from '@angular/core/testing';
import { ReleaseRepository } from '@marketplace/entities/release/data-access';
import {
  ReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import { provideLaunchControlFakes } from './provide-launch-control-fakes';

describe(provideLaunchControlFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLaunchControlFakes({
          releases: [releaseMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ReleaseRepositoryFake).getReleases()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideLaunchControlFakes()],
    });
    TestBed.inject(ReleaseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ReleaseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
