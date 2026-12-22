import { TestBed } from '@angular/core/testing';
import {
  WorkflowsApiFake,
  provideWorkflowsFakes,
} from '@marketplace/automation/workflows/testing';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { WorkflowsStore } from './workflows-store';

const flow = workflowMother.build({
  id: 'demo:1',
  name: 'Check large orders',
  kind: 'flow',
  status: 'on',
  team: 'orders',
  definition: { steps: [] },
});
const table = workflowMother.build({ id: 'demo:2', kind: 'table' });

describe(WorkflowsStore, () => {
  it('lists one kind, and what is added to it', async () => {
    const { store, flows } = setUpStore();
    await expect.poll(flows).toEqual(['Check large orders']);

    await store.begin({ kind: 'flow', name: 'Close the week', team: 'money' });

    await expect.poll(flows).toEqual(['Check large orders', 'Close the week']);
  });

  it('leaves what somebody begins with them', async () => {
    const { store } = setUpStore();

    const begun = await store.begin({ kind: 'flow', name: 'A', team: 'stock' });

    expect(begun).toMatchObject({ ownerId: 'demo:3', status: 'draft' });
  });

  it('copies what it does, as a draft', async () => {
    const { store } = setUpStore();

    const copy = await store.copy(flow, 'Copy of it');

    expect(copy).toMatchObject({
      name: 'Copy of it',
      status: 'draft',
      team: 'orders',
      definition: { steps: [] },
    });
  });

  it('lets the server publish', async () => {
    const { store } = setUpStore();

    const { version, versions } = await store.publish('demo:1', 'Faster');

    expect(version).toBe(flow.version + 1);
    expect(versions.at(-1)?.note).toBe('Faster');
  });

  it('switches it off and starts it', async () => {
    const { store, repository, api } = setUpStore();

    await store.switchOff(flow);
    await store.start(flow);

    expect(repository.getWorkflows()[0].status).toBe('paused');
    expect(api.started).toEqual(['demo:1']);
  });

  it('knows who works here', async () => {
    const { store } = setUpStore();
    const colleagues = TestBed.runInInjectionContext(() => store.colleagues());

    await expect
      .poll(() => colleagues.value()?.map(({ name }) => name))
      .toEqual(['Ines Quill', 'Noor Vale', 'Tarek Moss']);
  });
});

function setUpStore() {
  TestBed.configureTestingModule({
    providers: [provideWorkflowsFakes({ workflows: [flow, table] })],
  });
  const store = TestBed.inject(WorkflowsStore);
  const flows = TestBed.runInInjectionContext(() => store.all('flow'));
  return {
    store,
    flows: () => flows.value()?.items.map(({ name }) => name),
    repository: TestBed.inject(WorkflowRepositoryFake),
    api: TestBed.inject(WorkflowsApiFake),
  };
}
