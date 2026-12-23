import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideTaskRepositoryFake } from '@marketplace/entities/task/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import {
  WorkflowRepositoryFake,
  provideWorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { ApprovalsStore } from './approvals-store';

describe(ApprovalsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, workflowFake } = createStore();
    workflowFake.setWorkflows(workflowMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(workflowMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'on', label: 'undefined' });
    expect(store.steps(workflowMother.build({ status: 'archived' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, workflowFake } = createStore();
    const workflow = workflowMother.build({ status: 'draft' });
    workflowFake.setWorkflows([workflow]);

    await expect(store.move(workflow, 'on')).resolves.toMatchObject({
      status: 'on',
    });

    expect(workflowFake.getWorkflows()).toMatchObject([{ status: 'on' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'approval-chain-editor',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'automation/approvals/approval-chain-editor',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideWorkflowRepositoryFake(),
        provideTaskRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ApprovalsStore),
      api: TestBed.inject(ApiClientFake),
      workflowFake: TestBed.inject(WorkflowRepositoryFake),
    };
  }
});
