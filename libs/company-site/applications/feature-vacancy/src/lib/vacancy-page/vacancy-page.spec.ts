import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideHiringFakes } from '@marketplace/company-site/applications/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  JobRepositoryFake,
  jobMother,
} from '@marketplace/entities/job/testing';
import { VacancyPage } from './vacancy-page';

const JOB = jobMother.build({
  id: 'demo:1',
  title: 'Bookkeeper',
  status: 'open',
  hours: 40,
  startsAt: '2026-04-12T00:00:00Z',
  closesAt: '2026-03-26T23:59:59Z',
});

describe(VacancyPage, () => {
  it('changes a job and leaves the rest as it was', async () => {
    const { first } = await openJob('demo:1');

    await fillInForm({ 'What it is called': 'Accountant' });
    await press('Continue');
    await screen.findByRole('heading', { name: 'What people do' });
    await press('Continue');
    await fillInForm({ 'Hours a week': 30 });
    await press('Continue');
    await screen.findByRole('heading', { name: 'Applying' });
    await press('Continue');
    await press('Save the changes');

    await screen.findByText('It is changed.');
    expect(first()).toMatchObject({
      ...JOB,
      title: 'Accountant',
      hours: 30,
    });
  });

  it('asks for what a new job needs', async () => {
    await openJob('new');

    await press('Continue');

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  async function openJob(id: string) {
    TestBed.configureTestingModule({
      providers: [
        provideHiringFakes({ jobs: [JOB] }),
        provideRouter(
          [{ path: 'vacancy/:id', component: VacancyPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    await RouterTestingHarness.create(`/vacancy/${id}`);
    const repository = TestBed.inject(JobRepositoryFake);
    return { first: () => repository.getJobs()[0] };
  }
});
