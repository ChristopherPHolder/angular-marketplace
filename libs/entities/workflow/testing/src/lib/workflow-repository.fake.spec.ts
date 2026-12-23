import { TestBed } from '@angular/core/testing';
import { WorkflowRepository } from '@marketplace/entities/workflow/data-access';
import { readWorkflow } from '@marketplace/entities/workflow/model';
import {
  WorkflowRepositoryFake,
  provideWorkflowRepositoryFake,
} from './workflow-repository.fake';
import { workflowMother } from './workflow.mother';

describe(WorkflowRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createWorkflowRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createWorkflowRepositoryFake();

    const created = await repository.create(workflowMother.build());

    expect(fake.getWorkflows()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createWorkflowRepositoryFake();
    fake.setWorkflows([workflowMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'on' })).toMatchObject({
      status: 'on',
    });
  });

  it('fails on request', async () => {
    const { repository, fake } = createWorkflowRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createWorkflowRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('workflowMother', () => {
  it('makes complete ones that all differ', () => {
    const all = workflowMother.list(12);

    expect(all.map(readWorkflow)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createWorkflowRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideWorkflowRepositoryFake()],
  });
  const fake = TestBed.inject(WorkflowRepositoryFake);
  fake.setWorkflows(workflowMother.list(5));
  return { fake, repository: TestBed.inject(WorkflowRepository) };
}
