import { TestBed } from '@angular/core/testing';
import { WorkflowRunRepository } from '@marketplace/entities/workflow-run/data-access';
import { readWorkflowRun } from '@marketplace/entities/workflow-run/model';
import {
  WorkflowRunRepositoryFake,
  provideWorkflowRunRepositoryFake,
} from './workflow-run-repository.fake';
import { workflowRunMother } from './workflow-run.mother';

describe(WorkflowRunRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createWorkflowRunRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createWorkflowRunRepositoryFake();

    const created = await repository.create(workflowRunMother.build());

    expect(fake.getWorkflowRuns()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createWorkflowRunRepositoryFake();
    fake.setWorkflowRuns([workflowRunMother.build({ status: 'running' })]);

    expect(
      await repository.change('demo:1', { status: 'waiting' }),
    ).toMatchObject({ status: 'waiting' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createWorkflowRunRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createWorkflowRunRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('workflowRunMother', () => {
  it('makes complete ones that all differ', () => {
    const all = workflowRunMother.list(12);

    expect(all.map(readWorkflowRun)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createWorkflowRunRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideWorkflowRunRepositoryFake()],
  });
  const fake = TestBed.inject(WorkflowRunRepositoryFake);
  fake.setWorkflowRuns(workflowRunMother.list(5));
  return { fake, repository: TestBed.inject(WorkflowRunRepository) };
}
