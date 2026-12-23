import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { GoalRepository } from '@marketplace/entities/goal/data-access';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import { MilestonesStore } from '@marketplace/projects/milestones/data-access';
import { provideMilestonesFakes } from './provide-milestones-fakes';

describe(provideMilestonesFakes, () => {
  it('starts with a few goals', async () => {
    TestBed.configureTestingModule({
      providers: [provideMilestonesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MilestonesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideMilestonesFakes({ goals: [goalMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(GoalRepositoryFake).getGoals()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideMilestonesFakes()] });
    TestBed.inject(GoalRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(GoalRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
