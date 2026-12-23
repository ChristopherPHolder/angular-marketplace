import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { workflowMother } from '@marketplace/entities/workflow/testing';
import { WorkflowsApi } from './workflows-api';

const PATH = 'markets/harbour/areas/automation/workflows/demo%3A7';

describe(WorkflowsApi, () => {
  it('publishes with a note', async () => {
    const { api, client } = createWorkflowsApi();
    client.onPost(`${PATH}/publish`, workflowMother.build({ version: 4 }));

    const published = await api.publish('demo:7', 'Only for large ones');

    expect(published.version).toBe(4);
    expect(client.writes[0].body).toEqual({ note: 'Only for large ones' });
  });

  it('doesn’t take half an answer', async () => {
    const { api, client } = createWorkflowsApi();
    client.onPost(`${PATH}/publish`, { id: 'demo:7' });

    await expect(api.publish('demo:7', '')).rejects.toMatchObject({
      status: 502,
    });
  });

  it('puts whoever is signed in charge', async () => {
    const { api, client } = createWorkflowsApi();
    client.onPost(`${PATH}/owner`, workflowMother.build({ ownerId: 'demo:3' }));

    await expect(api.takeOver('demo:7')).resolves.toMatchObject({
      ownerId: 'demo:3',
    });
  });

  it('starts a run', async () => {
    const { api, client } = createWorkflowsApi();
    client.onPost(`${PATH}/start`, { id: 'demo:31' });

    await expect(api.start('demo:7')).resolves.toBe('demo:31');
  });
});

function createWorkflowsApi() {
  TestBed.configureTestingModule({
    providers: [
      provideApiClientFake(),
      provideMarket({ market: 'harbour', name: 'Harbour' }),
    ],
  });
  return {
    api: TestBed.inject(WorkflowsApi),
    client: TestBed.inject(ApiClientFake),
  };
}
