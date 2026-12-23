import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RequisitionRepository } from '@marketplace/entities/requisition/data-access';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { BuyerIntakeStore } from '@marketplace/procurement/buyer-intake/data-access';
import { provideBuyerIntakeFakes } from './provide-buyer-intake-fakes';

describe(provideBuyerIntakeFakes, () => {
  it('starts with a few requisitions', async () => {
    TestBed.configureTestingModule({
      providers: [provideBuyerIntakeFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(BuyerIntakeStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideBuyerIntakeFakes({
          requisitions: [requisitionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(RequisitionRepositoryFake).getRequisitions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideBuyerIntakeFakes()] });
    TestBed.inject(RequisitionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RequisitionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
