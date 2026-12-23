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
import { jobTitle } from '@marketplace/entities/job/model';
import {
  jobMother,
  provideJobRepositoryFake,
  JobRepositoryFake,
} from '@marketplace/entities/job/testing';
import { JobRecordPage } from './job-record-page';

describe(JobRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = jobMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideJobRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(JobRepositoryFake).setJobs([one]);
    TestBed.createComponent(JobRecordPage);

    expect((await screen.findAllByText(jobTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
