import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HiringSeed,
  provideHiringFakes,
} from '@marketplace/company-site/applications/testing';
import {
  JobRepositoryFake,
  jobMother,
} from '@marketplace/entities/job/testing';
import { VacanciesPage } from './vacancies-page';

const JOB = jobMother.build({
  id: 'demo:1',
  title: 'Bookkeeper',
  status: 'open',
  applicants: 4,
});

describe(VacanciesPage, () => {
  it('stops looking for somebody', async () => {
    const { first } = await openJobs({ jobs: [JOB] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Pause: Bookkeeper' }),
    );

    await expect.poll(() => first().status).toBe('paused');
    expect(
      await screen.findByRole('button', { name: 'Publish: Bookkeeper' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('leads to everybody who applied for a job', async () => {
    await openJobs({ jobs: [JOB] });

    const link = await screen.findByRole<HTMLAnchorElement>('link', {
      name: '4 applicants',
    });
    expect(link.getAttribute('href')).toMatch(/hiring-board\?jobId=demo:1$/);
  });

  it('has nothing to press for people who only look', async () => {
    await openJobs({
      jobs: [JOB],
      permissions: ['company-site.applications.view'],
    });

    await screen.findByRole('link', { name: 'Bookkeeper' });
    expect(screen.queryByRole('link', { name: 'Write a job' })).toBeNull();
    expect(
      screen.queryByRole('button', { name: 'Pause: Bookkeeper' }),
    ).toBeNull();
  });

  async function openJobs(seed: HiringSeed) {
    TestBed.configureTestingModule({
      providers: [
        provideHiringFakes(seed),
        provideRouter([{ path: 'jobs', component: VacanciesPage }]),
      ],
    });
    await RouterTestingHarness.create('/jobs');
    const repository = TestBed.inject(JobRepositoryFake);
    return { first: () => repository.getJobs()[0] };
  }
});
