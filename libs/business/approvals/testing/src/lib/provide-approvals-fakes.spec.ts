import { TestBed } from '@angular/core/testing';
import { ApprovalsStore } from '@marketplace/business/approvals/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RequisitionRepository } from '@marketplace/entities/requisition/data-access';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { provideApprovalsFakes } from './provide-approvals-fakes';

describe(provideApprovalsFakes, () => {
  it('starts with a few requisitions', async () => {
    TestBed.configureTestingModule({
      providers: [provideApprovalsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ApprovalsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideApprovalsFakes({
          requisitions: [requisitionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(RequisitionRepositoryFake).getRequisitions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideApprovalsFakes()] });
    TestBed.inject(RequisitionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RequisitionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
