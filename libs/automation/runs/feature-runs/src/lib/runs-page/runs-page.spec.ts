import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWorkflowsFakes } from '@marketplace/automation/workflows/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { workflowMother } from '@marketplace/entities/workflow/testing';
import {
  WorkflowRunRepositoryFake,
  provideWorkflowRunRepositoryFake,
  workflowRunMother,
} from '@marketplace/entities/workflow-run/testing';
import { RunsPage } from './runs-page';

describe(RunsPage, () => {
  it('shows only those that failed', async () => {
    await mountRuns();
    await screen.findByRole('link', { name: 'Check large orders' });

    await userEvent.click(screen.getByRole('radio', { name: 'Failed' }));

    await expect
      .poll(() => screen.getAllByRole('link').map((one) => one.textContent))
      .toEqual(['Thank new customers']);
  });

  it('says whose runs they are, and shows all of them again', async () => {
    await mountRuns('/?workflowId=demo:1');

    await userEvent.click(
      await screen.findByRole('button', {
        name: /Show the runs of every workflow/,
      }),
    );

    expect(
      await screen.findByRole('link', { name: 'Thank new customers' }),
    ).toBeTruthy();
  });

  it('says when nothing has run yet', async () => {
    await mountRuns('/', []);

    expect(await screen.findByText('Nothing has run yet')).toBeTruthy();
  });
});

const runs = [
  workflowRunMother.build({
    id: 'demo:1',
    status: 'done',
    workflowId: 'demo:1',
    workflowName: 'Check large orders',
  }),
  workflowRunMother.build({
    id: 'demo:2',
    status: 'failed',
    workflowId: 'demo:2',
    workflowName: 'Thank new customers',
  }),
];

async function mountRuns(url = '/', all = runs) {
  TestBed.configureTestingModule({
    providers: [
      provideWorkflowsFakes({
        workflows: [
          workflowMother.build({ id: 'demo:1', name: 'Check large orders' }),
        ],
      }),
      provideWorkflowRunRepositoryFake(),
      provideApiClientFake(),
      provideRouter([{ path: '**', children: [] }]),
    ],
  });
  TestBed.inject(WorkflowRunRepositoryFake).setWorkflowRuns(all);
  await TestBed.inject(Router).navigateByUrl(url);
  TestBed.createComponent(RunsPage);
}
