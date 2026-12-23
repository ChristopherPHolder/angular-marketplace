import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { workflowTitle } from '@marketplace/entities/workflow/model';
import {
  workflowMother,
  provideWorkflowRepositoryFake,
  WorkflowRepositoryFake,
} from '@marketplace/entities/workflow/testing';
import { WorkflowsPage } from './workflows-page';

describe(WorkflowsPage, () => {
  it('shows what there is', async () => {
    const one = workflowMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideWorkflowRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(WorkflowRepositoryFake).setWorkflows([one]);
    TestBed.createComponent(WorkflowsPage);

    expect(
      (await screen.findAllByText(workflowTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
