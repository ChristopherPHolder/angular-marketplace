import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { workflowRunTitle } from '@marketplace/entities/workflow-run/model';
import {
  workflowRunMother,
  provideWorkflowRunRepositoryFake,
  WorkflowRunRepositoryFake,
} from '@marketplace/entities/workflow-run/testing';
import { WorkflowRunRecordPage } from './workflow-run-record-page';

describe(WorkflowRunRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = workflowRunMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideWorkflowRunRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(WorkflowRunRepositoryFake).setWorkflowRuns([one]);
    TestBed.createComponent(WorkflowRunRecordPage);

    expect(
      (await screen.findAllByText(workflowRunTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
