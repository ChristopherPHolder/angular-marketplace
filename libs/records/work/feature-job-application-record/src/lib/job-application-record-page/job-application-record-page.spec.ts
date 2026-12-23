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
import { jobApplicationTitle } from '@marketplace/entities/job-application/model';
import {
  jobApplicationMother,
  provideJobApplicationRepositoryFake,
  JobApplicationRepositoryFake,
} from '@marketplace/entities/job-application/testing';
import { JobApplicationRecordPage } from './job-application-record-page';

describe(JobApplicationRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = jobApplicationMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideJobApplicationRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(JobApplicationRepositoryFake).setJobApplications([one]);
    TestBed.createComponent(JobApplicationRecordPage);

    expect(
      (await screen.findAllByText(jobApplicationTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
