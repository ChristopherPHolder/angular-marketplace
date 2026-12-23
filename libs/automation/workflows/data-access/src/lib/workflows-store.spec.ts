import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import {
  WorkflowRepositoryFake,
  provideWorkflowRepositoryFake,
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

const PATH = 'markets/harbour/areas/automation/workflows/demo%3A1';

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
    const { store, api } = setUpStore();
    api.onPost(`${PATH}/publish`, { ...flow, version: 7 });

    const { version } = await store.publish('demo:1', 'Faster');

    expect(version).toBe(7);
    expect(api.writes[0].body).toEqual({ note: 'Faster' });
  });

  it('switches it off and starts it', async () => {
    const { store, repository, api } = setUpStore();
    api.onPost(`${PATH}/start`, { id: 'demo:31' });

    await store.switchOff(flow);
    const run = await store.start(flow);

    expect(repository.getWorkflows()[0].status).toBe('paused');
    expect(run).toBe('demo:31');
  });

  it('knows who works here', async () => {
    const { store } = setUpStore();
    const colleagues = TestBed.runInInjectionContext(() => store.colleagues());

    await expect
      .poll(() => colleagues.value()?.map(({ name }) => name))
      .toEqual(['Noor Vale', 'Tarek Moss']);
  });
});

function setUpStore() {
  TestBed.configureTestingModule({
    providers: [
      // Our own fakes are built on this library, so not here.
      provideMarket({ market: 'harbour', name: 'Harbour' }),
      provideSignedInUser({ id: 'demo:3', name: 'Noor Vale', permissions: [] }),
      provideApiClientFake(),
      provideWorkflowRepositoryFake(),
      provideUserRepositoryFake(),
    ],
  });
  TestBed.inject(WorkflowRepositoryFake).setWorkflows([flow, table]);
  TestBed.inject(UserRepositoryFake).setUsers([
    userMother.build({ id: 'demo:27', name: 'Tarek Moss', role: 'staff' }),
    userMother.build({ id: 'demo:3', name: 'Noor Vale', role: 'staff' }),
    userMother.build({ id: 'demo:7', name: 'Ada Buyer', role: 'member' }),
  ]);
  const store = TestBed.inject(WorkflowsStore);
  const flows = TestBed.runInInjectionContext(() => store.all('flow'));
  return {
    store,
    flows: () => flows.value()?.items.map(({ name }) => name),
    repository: TestBed.inject(WorkflowRepositoryFake),
    api: TestBed.inject(ApiClientFake),
  };
}
