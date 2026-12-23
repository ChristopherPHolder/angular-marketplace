import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RequisitionRepository } from '@marketplace/entities/requisition/data-access';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { SpareSuppliesStore } from '@marketplace/facilities/spare-supplies/data-access';
import { provideSpareSuppliesFakes } from './provide-spare-supplies-fakes';

describe(provideSpareSuppliesFakes, () => {
  it('starts with a few requisitions', async () => {
    TestBed.configureTestingModule({
      providers: [provideSpareSuppliesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SpareSuppliesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSpareSuppliesFakes({
          requisitions: [requisitionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(RequisitionRepositoryFake).getRequisitions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideSpareSuppliesFakes()],
    });
    TestBed.inject(RequisitionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RequisitionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
