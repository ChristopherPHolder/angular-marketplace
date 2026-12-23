import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { jobApplicationTitle } from '@marketplace/entities/job-application/model';
import {
  jobApplicationMother,
  provideJobApplicationRepositoryFake,
  JobApplicationRepositoryFake,
} from '@marketplace/entities/job-application/testing';
import { JobApplicationsPage } from './job-applications-page';

describe(JobApplicationsPage, () => {
  it('shows what there is', async () => {
    const one = jobApplicationMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideJobApplicationRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(JobApplicationRepositoryFake).setJobApplications([one]);
    TestBed.createComponent(JobApplicationsPage);

    expect(
      (await screen.findAllByText(jobApplicationTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
