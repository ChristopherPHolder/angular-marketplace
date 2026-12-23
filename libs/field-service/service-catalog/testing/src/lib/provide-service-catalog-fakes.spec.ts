import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlanRepository } from '@marketplace/entities/plan/data-access';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import { ServiceCatalogStore } from '@marketplace/field-service/service-catalog/data-access';
import { provideServiceCatalogFakes } from './provide-service-catalog-fakes';

describe(provideServiceCatalogFakes, () => {
  it('starts with a few plans', async () => {
    TestBed.configureTestingModule({
      providers: [provideServiceCatalogFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ServiceCatalogStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideServiceCatalogFakes({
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
      providers: [provideServiceCatalogFakes()],
    });
    TestBed.inject(PlanRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PlanRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
