import { TestBed } from '@angular/core/testing';
import { DataFlowsStore } from '@marketplace/automation/data-flows/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { WorkflowRepository } from '@marketplace/entities/workflow/data-access';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { provideDataFlowsFakes } from './provide-data-flows-fakes';

describe(provideDataFlowsFakes, () => {
  it('starts with a few workflows', async () => {
    TestBed.configureTestingModule({
      providers: [provideDataFlowsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DataFlowsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDataFlowsFakes({
          workflows: [workflowMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(WorkflowRepositoryFake).getWorkflows()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideDataFlowsFakes()] });
    TestBed.inject(WorkflowRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(WorkflowRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
