import { TestBed } from '@angular/core/testing';
import { WorkflowsStore } from '@marketplace/automation/workflows/data-access';
import { WorkflowRepositoryFake } from '@marketplace/entities/workflow/testing';
import { provideWorkflowsFakes } from './provide-workflows-fakes';
import { WorkflowsApiFake } from './workflows-api-fake';

describe(provideWorkflowsFakes, () => {
  it('starts with a few workflows', () => {
    const { repository } = setUp();

    expect(repository.getWorkflows()).toHaveLength(6);
  });

  it('publishes among them', async () => {
    const { store, repository } = setUp();

    const { version } = await store.publish('demo:1', 'Better');

    expect(repository.getWorkflows()[0]).toMatchObject({
      version,
      versions: expect.arrayContaining([
        expect.objectContaining({ note: 'Better' }),
      ]),
    });
  });

  it('refuses until told otherwise', async () => {
    const { store, api } = setUp();

    api.refuse(422);
    await expect(store.publish('demo:1', '')).rejects.toMatchObject({
      status: 422,
    });

    api.refuse();
    await expect(store.publish('demo:1', '')).resolves.toBeDefined();
  });
});

function setUp() {
  TestBed.configureTestingModule({ providers: [provideWorkflowsFakes()] });
  return {
    store: TestBed.inject(WorkflowsStore),
    repository: TestBed.inject(WorkflowRepositoryFake),
    api: TestBed.inject(WorkflowsApiFake),
  };
}
