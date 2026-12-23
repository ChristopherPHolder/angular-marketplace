import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { jobTitle } from '@marketplace/entities/job/model';
import {
  jobMother,
  provideJobRepositoryFake,
  JobRepositoryFake,
} from '@marketplace/entities/job/testing';
import { JobsPage } from './jobs-page';

describe(JobsPage, () => {
  it('shows what there is', async () => {
    const one = jobMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideJobRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(JobRepositoryFake).setJobs([one]);
    TestBed.createComponent(JobsPage);

    expect((await screen.findAllByText(jobTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
