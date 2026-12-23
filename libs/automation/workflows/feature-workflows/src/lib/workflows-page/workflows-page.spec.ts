import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  WorkflowsSeed,
  provideWorkflowsFakes,
} from '@marketplace/automation/workflows/testing';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { WorkflowsPage } from './workflows-page';

describe(WorkflowsPage, () => {
  it('says what starts each one, and leaves tables and chains out', async () => {
    await mountWorkflows();

    const list = await screen.findByRole('list');

    expect(within(list).getByText('An order was placed')).toBeTruthy();
    expect(within(list).queryByText('Shipping costs')).toBeNull();
  });

  it('switches one off', async () => {
    const { getWorkflow } = await mountWorkflows();

    await userEvent.click(
      screen.getByRole('switch', { name: 'Check large orders is on' }),
    );

    await expect.poll(() => getWorkflow('demo:1')?.status).toBe('paused');
  });

  it('begins a new one and opens it', async () => {
    const { router, getWorkflows } = await mountWorkflows();

    await userEvent.click(screen.getByRole('button', { name: 'New workflow' }));
    await userEvent.type(
      await screen.findByRole('textbox', { name: /What it is called/ }),
      'Thank new customers',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Go on' }));

    await expect
      .poll(() => getWorkflows().at(0))
      .toMatchObject({ name: 'Thank new customers', kind: 'flow' });
    const { id } = getWorkflows().at(0) ?? {};
    await expect
      .poll(() => decodeURIComponent(router.url))
      .toBe(`/harbour/automation/workflows/${id}`);
  });

  it('changes nothing for somebody who only looks', async () => {
    await mountWorkflows({ permissions: ['automation.workflows.view'] });

    const [first] = screen.getAllByRole<HTMLInputElement>('switch');

    expect(first.disabled).toBe(true);
    expect(screen.queryByRole('button', { name: 'New workflow' })).toBeNull();
  });
});

async function mountWorkflows(seed: WorkflowsSeed = {}) {
  const started = {
    steps: [{ id: 's1', type: 'trigger', uses: 'order.placed', settings: {} }],
    links: [],
  };
  TestBed.configureTestingModule({
    providers: [
      provideWorkflowsFakes({
        workflows: [
          workflowMother.build({
            id: 'demo:1',
            name: 'Check large orders',
            kind: 'flow',
            status: 'on',
            version: 1,
            versions: [],
            definition: started,
          }),
          workflowMother.build({
            id: 'demo:2',
            name: 'Shipping costs',
            kind: 'table',
          }),
        ],
        ...seed,
      }),
      provideRouter([{ path: '**', children: [] }]),
    ],
  });
  const repository = TestBed.inject(WorkflowRepositoryFake);
  TestBed.createComponent(WorkflowsPage);
  await screen.findByRole('link', { name: 'Check large orders' });
  return {
    router: TestBed.inject(Router),
    getWorkflows: () => repository.getWorkflows(),
    getWorkflow: (id: string) =>
      repository.getWorkflows().find((one) => one.id === id),
  };
}
