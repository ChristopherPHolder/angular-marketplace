import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { screen } from '@testing-library/dom';
import {
  openJobWith,
  provideCareersFakes,
} from '@marketplace/company-site/careers/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Job } from '@marketplace/entities/job/model';
import { JobRepositoryFake } from '@marketplace/entities/job/testing';
import { JobDescriptionWidget } from './job-description-widget';

describe(JobDescriptionWidget, () => {
  it('says what the job is, and leads to the form', async () => {
    mountJob({ title: 'Bookkeeper', tasks: ['Close the month'] });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Bookkeeper' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Close the month')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('link', { name: 'Apply for this job' }),
    ).toHaveProperty('pathname', '/company-site/careers/apply/demo:1');
    expect(TestBed.inject(Title).getTitle()).toContain('Bookkeeper');
  });

  it('has no way to apply for a job that is taken', async () => {
    mountJob({ title: 'Bookkeeper', status: 'filled' });

    expect(
      await screen.findByText(/Nobody can apply for this job any more/),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.queryByRole('link', { name: 'Apply for this job' }),
    ).toBeNull();
  });

  it('keeps to itself who decides where a market wants that', async () => {
    mountJob({ managerName: 'Noor Vale' }, { showsManager: false });

    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByText('Noor Vale')).toBeNull();
  });

  function mountJob(job: Partial<Job>, options = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCareersFakes(),
        provideWidget({ context: { jobId: 'demo:1' }, options }),
      ],
    });
    TestBed.inject(JobRepositoryFake).setJobs([
      openJobWith({ id: 'demo:1', ...job }),
    ]);
    TestBed.createComponent(JobDescriptionWidget);
  }
});
