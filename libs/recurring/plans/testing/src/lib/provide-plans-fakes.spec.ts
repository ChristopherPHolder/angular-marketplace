import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlanRepository } from '@marketplace/entities/plan/data-access';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import { PlansStore } from '@marketplace/recurring/plans/data-access';
import { providePlansFakes } from './provide-plans-fakes';

describe(providePlansFakes, () => {
  it('starts with a few plans', async () => {
    TestBed.configureTestingModule({
      providers: [providePlansFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PlansStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePlansFakes({ plans: [planMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(PlanRepositoryFake).getPlans()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePlansFakes()] });
    TestBed.inject(PlanRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PlanRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
