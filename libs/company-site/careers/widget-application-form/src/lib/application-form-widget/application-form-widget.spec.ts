import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  openJobWith,
  provideCareersFakes,
} from '@marketplace/company-site/careers/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { JobApplicationRepositoryFake } from '@marketplace/entities/job-application/testing';
import { Job } from '@marketplace/entities/job/model';
import { JobRepositoryFake } from '@marketplace/entities/job/testing';
import { ApplicationFormWidget } from './application-form-widget';

describe(ApplicationFormWidget, () => {
  it('sends who somebody is and what they answered', async () => {
    const applications = mountForm();

    await answerEverything();
    await press('Send my application');

    expect(
      await screen.findByText(
        'You hear from us within 10 days, also when it is a no.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(applications.getJobApplications()).toMatchObject([
      {
        jobId: 'demo:1',
        name: 'Juno Hale',
        email: 'juno@mail.invalid',
        answers: [{ question: 'Can you start at six?', answer: 'Yes' }],
      },
    ]);
  });

  it('keeps every answer when sending fails', async () => {
    const applications = mountForm();

    await answerEverything();
    applications.refuse(503);
    await press('Send my application');

    expect(
      await screen.findByText(/Your answers are still here/),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Juno Hale')).toBeInstanceOf(HTMLElement);
  });

  it('has no form for a job that is taken', async () => {
    mountForm({ status: 'filled' });

    expect(
      await screen.findByRole('heading', {
        name: 'Nobody can apply for this job any more',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  async function answerEverything() {
    await fillInForm({
      'Your name': 'Juno Hale',
      'Your email address': 'juno@mail.invalid',
    });
    await press('Continue');
    await fillInForm({ 'Can you start at six?': 'Yes' });
    await press('Continue');
  }

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function mountForm(job: Partial<Job> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCareersFakes(),
        provideWidget({ context: { jobId: 'demo:1' } }),
      ],
    });
    TestBed.inject(JobRepositoryFake).setJobs([
      openJobWith({
        id: 'demo:1',
        questions: [
          {
            id: 'early',
            question: 'Can you start at six?',
            kind: 'yes-no',
            required: true,
          },
        ],
        ...job,
      }),
    ]);
    TestBed.createComponent(ApplicationFormWidget);
    return TestBed.inject(JobApplicationRepositoryFake);
  }
});
