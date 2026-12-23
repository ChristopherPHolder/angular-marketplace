import type { Job } from '@marketplace/entities/job/model';
import { jobDraftOf, toJobForm } from './job-form';

const job: Job = {
  id: 'demo:1',
  status: 'open',
  title: 'Bookkeeper',
  team: 'finance',
  kind: 'full-time',
  workplace: 'on-site',
  level: 'some',
  city: 'Eastmere',
  country: 'ES',
  summary: 'You know what we earned before the month is over.',
  about: 'You match payments with orders.',
  tasks: ['Close the month', 'Talk to auditors'],
  skills: [],
  offers: [],
  payFrom: { amount: 3000, currency: 'EUR' },
  payTo: { amount: 3600, currency: 'EUR' },
  hours: 38,
  startsAt: undefined,
  closesAt: '2026-04-01T23:59:59Z',
  questions: [
    {
      id: 'start',
      question: 'When could you start?',
      kind: 'text',
      required: true,
    },
  ],
  managerId: 'demo:3',
  managerName: 'Noor Vale',
  places: 1,
};

describe(jobDraftOf, () => {
  it('gives back what was there when nobody changed anything', () => {
    const draft = jobDraftOf(toJobForm(job), {
      currency: 'EUR',
      managerId: job.managerId,
      known: job.questions,
    });

    expect(job).toMatchObject(draft);
  });

  it('gives a new question a name of its own', () => {
    const { questions } = jobDraftOf(
      { questions: ['Can you drive? | yes-no | yes', ' '] },
      { currency: 'EUR', managerId: 'demo:3' },
    );

    expect(questions).toEqual([
      {
        id: 'asked-1-can-you-drive-',
        question: 'Can you drive?',
        kind: 'yes-no',
        required: true,
      },
    ]);
  });
});
