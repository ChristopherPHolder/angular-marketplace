import { TestBed } from '@angular/core/testing';
import { RevenuePlanningStore } from '@marketplace/commissions/revenue-planning/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { GoalRepository } from '@marketplace/entities/goal/data-access';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import { provideRevenuePlanningFakes } from './provide-revenue-planning-fakes';

describe(provideRevenuePlanningFakes, () => {
  it('starts with a few goals', async () => {
    TestBed.configureTestingModule({
      providers: [provideRevenuePlanningFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RevenuePlanningStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRevenuePlanningFakes({
          goals: [goalMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(GoalRepositoryFake).getGoals()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideRevenuePlanningFakes()],
    });
    TestBed.inject(GoalRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(GoalRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
