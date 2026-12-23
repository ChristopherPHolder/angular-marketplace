import { TestBed } from '@angular/core/testing';
import { GoalRepository } from '@marketplace/entities/goal/data-access';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import { QuotasStore } from '@marketplace/quoting/quotas/data-access';
import { provideQuotasFakes } from './provide-quotas-fakes';

describe(provideQuotasFakes, () => {
  it('starts with a few goals', async () => {
    TestBed.configureTestingModule({ providers: [provideQuotasFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(QuotasStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideQuotasFakes({ goals: [goalMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(GoalRepositoryFake).getGoals()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideQuotasFakes()] });
    TestBed.inject(GoalRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(GoalRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
