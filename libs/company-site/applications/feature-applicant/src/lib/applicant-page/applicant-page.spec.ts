import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideHiringFakes } from '@marketplace/company-site/applications/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { JobApplication } from '@marketplace/entities/job-application/model';
import {
  JobApplicationRepositoryFake,
  jobApplicationMother,
} from '@marketplace/entities/job-application/testing';
import { ApplicantPage } from './applicant-page';

const OTHERS = {
  byId: 'demo:9',
  byName: 'Oda Finch',
  about: 'Experience',
  score: 4,
};

describe(ApplicantPage, () => {
  it('says no with a reason, and has the email ready', async () => {
    const { first } = await openApplicant({ status: 'new' });

    await press('Say no');
    await userEvent.click(
      await screen.findByRole('radio', { name: 'The job is taken' }),
    );
    await press('Say no');

    const email = await screen.findByRole<HTMLAnchorElement>('link', {
      name: 'Open the email',
    });
    expect(new URL(email.href).searchParams.get('body')).toMatch(
      /^Juno,\n\nThank you for the time you took/,
    );
    expect(first()).toMatchObject({
      status: 'rejected',
      reason: 'The job is taken',
    });
  });

  it('plans an interview', async () => {
    const { first } = await openApplicant({ status: 'interview' });

    await press('Plan an interview');
    await fillInForm({ Day: '2099-04-01', Time: '09:30', How: 'By phone' });
    await press('Plan it');

    await expect
      .poll(() => first().interviews)
      .toEqual([
        {
          at: '2099-04-01T09:30:00.000Z',
          kind: 'phone',
          withId: 'demo:3',
          withName: 'Noor Vale',
        },
      ]);
    await press('Cancel it');
    await expect.poll(() => first().interviews).toEqual([]);
  });

  it('shows what others think after one has said it too', async () => {
    const { first } = await openApplicant({ scores: [OTHERS] });
    await screen.findByText(/You see it after you have/);
    expect(screen.queryByText('Oda Finch')).toBeNull();

    const stars = await screen.findByRole('radiogroup', { name: 'Experience' });
    await userEvent.click(within(stars).getAllByRole('radio')[1]);
    await press('Save what I think');

    expect(
      await screen.findByRole('rowheader', { name: 'Oda Finch' }),
    ).toBeInstanceOf(HTMLElement);
    expect(first().scores).toMatchObject([
      OTHERS,
      { byId: 'demo:3', about: 'Experience', score: 2 },
    ]);
  });

  it('only lets people look who may not decide', async () => {
    await openApplicant({ status: 'new' }, ['company-site.applications.view']);

    await screen.findByRole('heading', { level: 1, name: 'Juno Hale' });
    expect(screen.queryByRole('button', { name: 'Say no' })).toBeNull();
    expect(
      screen.queryByRole('button', { name: 'Plan an interview' }),
    ).toBeNull();
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  async function openApplicant(
    changes: Partial<JobApplication>,
    permissions?: readonly string[],
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideHiringFakes({
          permissions,
          applications: [
            jobApplicationMother.build({
              id: 'demo:1',
              name: 'Juno Hale',
              interviews: [],
              scores: [],
              ...changes,
            }),
          ],
        }),
        provideRouter(
          [{ path: 'applicant/:id', component: ApplicantPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    await RouterTestingHarness.create('/applicant/demo:1');
    const repository = TestBed.inject(JobApplicationRepositoryFake);
    return { first: () => repository.getJobApplications()[0] };
  }
});
