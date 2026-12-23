import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SeasonRepository } from '@marketplace/entities/season/data-access';
import {
  SeasonRepositoryFake,
  seasonMother,
} from '@marketplace/entities/season/testing';
import { SeasonsStore } from '@marketplace/venues/seasons/data-access';
import { provideSeasonsFakes } from './provide-seasons-fakes';

describe(provideSeasonsFakes, () => {
  it('starts with a few season tickets', async () => {
    TestBed.configureTestingModule({
      providers: [provideSeasonsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SeasonsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSeasonsFakes({
          seasons: [seasonMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SeasonRepositoryFake).getSeasons()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSeasonsFakes()] });
    TestBed.inject(SeasonRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SeasonRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
