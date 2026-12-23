import { TestBed } from '@angular/core/testing';
import { ApprovalsStore } from '@marketplace/automation/approvals/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { WorkflowRepository } from '@marketplace/entities/workflow/data-access';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { provideApprovalsFakes } from './provide-approvals-fakes';

describe(provideApprovalsFakes, () => {
  it('starts with a few workflows', async () => {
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
          workflows: [workflowMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(WorkflowRepositoryFake).getWorkflows()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideApprovalsFakes()] });
    TestBed.inject(WorkflowRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(WorkflowRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
