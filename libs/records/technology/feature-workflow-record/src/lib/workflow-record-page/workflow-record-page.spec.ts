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
import { workflowTitle } from '@marketplace/entities/workflow/model';
import {
  workflowMother,
  provideWorkflowRepositoryFake,
  WorkflowRepositoryFake,
} from '@marketplace/entities/workflow/testing';
import { WorkflowRecordPage } from './workflow-record-page';

describe(WorkflowRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = workflowMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideWorkflowRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(WorkflowRepositoryFake).setWorkflows([one]);
    TestBed.createComponent(WorkflowRecordPage);

    expect(
      (await screen.findAllByText(workflowTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
