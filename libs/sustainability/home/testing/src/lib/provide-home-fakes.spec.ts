import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { GoalRepository } from '@marketplace/entities/goal/data-access';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import { HomeStore } from '@marketplace/sustainability/home/data-access';
import { provideHomeFakes } from './provide-home-fakes';

describe(provideHomeFakes, () => {
  it('starts with a few goals', async () => {
    TestBed.configureTestingModule({
      providers: [provideHomeFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(HomeStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({ goals: [goalMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(GoalRepositoryFake).getGoals()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideHomeFakes()] });
    TestBed.inject(GoalRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(GoalRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
