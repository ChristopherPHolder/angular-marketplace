import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { workflowRunTitle } from '@marketplace/entities/workflow-run/model';
import {
  workflowRunMother,
  provideWorkflowRunRepositoryFake,
  WorkflowRunRepositoryFake,
} from '@marketplace/entities/workflow-run/testing';
import { WorkflowRunsPage } from './workflow-runs-page';

describe(WorkflowRunsPage, () => {
  it('shows what there is', async () => {
    const one = workflowRunMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideWorkflowRunRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(WorkflowRunRepositoryFake).setWorkflowRuns([one]);
    TestBed.createComponent(WorkflowRunsPage);

    expect(
      (await screen.findAllByText(workflowRunTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
