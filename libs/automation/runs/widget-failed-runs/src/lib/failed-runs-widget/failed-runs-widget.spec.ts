import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWorkflowsFakes } from '@marketplace/automation/workflows/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import type { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import {
  WorkflowRunRepositoryFake,
  provideWorkflowRunRepositoryFake,
  workflowRunMother,
} from '@marketplace/entities/workflow-run/testing';
import { FailedRunsWidget } from './failed-runs-widget';

describe(FailedRunsWidget, () => {
  it('shows a few, and where the others are', async () => {
    mountWidget(workflowRunMother.list(6, { status: 'failed' }));

    expect(await screen.findByRole('link', { name: 'See all 6' })).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('is happy when nothing failed', async () => {
    mountWidget(workflowRunMother.list(2, { status: 'done' }));

    expect(await screen.findByText(/^Nothing failed/)).toBeTruthy();
  });
});

function mountWidget(runs: readonly WorkflowRun[]) {
  TestBed.configureTestingModule({
    providers: [
      provideWorkflowsFakes(),
      provideWorkflowRunRepositoryFake(),
      provideApiClientFake(),
      provideRouter([]),
    ],
  });
  TestBed.inject(WorkflowRunRepositoryFake).setWorkflowRuns(runs);
  TestBed.createComponent(FailedRunsWidget);
}
