import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlanRepository } from '@marketplace/entities/plan/data-access';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import { InspectionPlansStore } from '@marketplace/quality/inspection-plans/data-access';
import { provideInspectionPlansFakes } from './provide-inspection-plans-fakes';

describe(provideInspectionPlansFakes, () => {
  it('starts with a few plans', async () => {
    TestBed.configureTestingModule({
      providers: [provideInspectionPlansFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(InspectionPlansStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideInspectionPlansFakes({
          plans: [planMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PlanRepositoryFake).getPlans()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideInspectionPlansFakes()],
    });
    TestBed.inject(PlanRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PlanRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
