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

const WITH_FORM = ['company-site/applications'];

describe(JobDescriptionWidget, () => {
  it('says what the job is, and how to apply', async () => {
    mountJob({ title: 'Bookkeeper', tasks: ['Close the month'] });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Bookkeeper' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Close the month')).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('link', { name: 'Apply by email' })).toHaveProperty(
      'href',
      'mailto:jobs@mail.invalid?subject=Bookkeeper',
    );
    expect(TestBed.inject(Title).getTitle()).toContain('Bookkeeper');
  });

  it('has no way to apply for a job that is taken', async () => {
    mountJob({ title: 'Bookkeeper', status: 'filled' });

    expect(
      await screen.findByText(/Nobody can apply for this job any more/),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link', { name: 'Apply by email' })).toBeNull();
  });

  it('leads to the form where somebody reads what comes in', async () => {
    mountJob({}, {}, WITH_FORM);

    expect(
      await screen.findByRole('link', { name: 'Apply for this job' }),
    ).toHaveProperty('pathname', '/company-site/careers/apply/demo:1');
    expect(screen.queryByRole('link', { name: 'Apply by email' })).toBeNull();
  });

  it('only says what to do where a market takes no emails', async () => {
    mountJob({}, { applyTo: '', applyHint: 'Come by on a Tuesday.' });

    expect(await screen.findByText('Come by on a Tuesday.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('link', { name: 'Apply by email' })).toBeNull();
  });

  it('keeps to itself who decides where a market wants that', async () => {
    mountJob({ managerName: 'Noor Vale' }, { showsManager: false });

    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByText('Noor Vale')).toBeNull();
  });

  function mountJob(
    job: Partial<Job>,
    options = {},
    modules: readonly string[] = [],
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCareersFakes({ modules }),
        provideWidget({ context: { jobId: 'demo:1' }, options }),
      ],
    });
    TestBed.inject(JobRepositoryFake).setJobs([
      openJobWith({ id: 'demo:1', ...job }),
    ]);
    TestBed.createComponent(JobDescriptionWidget);
  }
});
