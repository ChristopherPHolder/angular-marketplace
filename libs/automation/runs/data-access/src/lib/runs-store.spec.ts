import { TestBed } from '@angular/core/testing';
import { ApiClient, ApiError } from '@marketplace/core/api/util';
import { provideWorkflowsFakes } from '@marketplace/automation/workflows/testing';
import {
  WorkflowRunRepositoryFake,
  provideWorkflowRunRepositoryFake,
  workflowRunMother,
} from '@marketplace/entities/workflow-run/testing';
import { RunsStore } from './runs-store';

const failed = workflowRunMother.build({ id: 'demo:4', status: 'failed' });

describe(RunsStore, () => {
  it('shows what became of a run after another try', async () => {
    const { store, repository } = setUp();
    const run = TestBed.runInInjectionContext(() => store.one(() => 'demo:4'));
    await expect.poll(() => run.value()?.status).toBe('failed');

    repository.setWorkflowRuns([{ ...failed, status: 'running' }]);
    await store.retry(failed);

    await expect.poll(() => run.value()?.status).toBe('running');
  });

  it('asks the server to end one', async () => {
    const { store, asked } = setUp();

    await store.stop(failed);

    expect(asked).toEqual([
      'markets/harbour/areas/automation/runs/demo%3A4/stop',
    ]);
  });

  it('says when the server refuses', async () => {
    const { store } = setUp(new ApiError(409, 'It is over'));

    await expect(store.stop(failed)).rejects.toMatchObject({ status: 409 });
  });
});

function setUp(refusal?: ApiError) {
  const asked: string[] = [];
  TestBed.configureTestingModule({
    providers: [
      provideWorkflowsFakes(),
      provideWorkflowRunRepositoryFake(),
      {
        provide: ApiClient,
        useValue: {
          post: async (path: string) => {
            asked.push(path);
            if (refusal) throw refusal;
          },
        },
      },
    ],
  });
  const repository = TestBed.inject(WorkflowRunRepositoryFake);
  repository.setWorkflowRuns([failed]);
  return { store: TestBed.inject(RunsStore), repository, asked };
}
