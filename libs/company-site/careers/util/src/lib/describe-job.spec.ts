import type { Job } from '@marketplace/entities/job/model';
import { describeJob } from './describe-job';

const JOB: Job = {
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
  questions: [],
  managerId: 'demo:3',
  managerName: 'Noor Vale',
  places: 1,
};

describe(describeJob, () => {
  it('says what it pays and until when people can apply', () => {
    const job = { ...JOB, closesAt: '2026-04-01T00:00:00Z' };

    expect(describeJob(job, 'Tidewater')).toMatchObject({
      '@type': 'JobPosting',
      title: 'Bookkeeper',
      validThrough: '2026-04-01T00:00:00Z',
      jobLocationType: undefined,
      hiringOrganization: { name: 'Tidewater' },
      baseSalary: {
        currency: 'EUR',
        value: { minValue: 3000, maxValue: 3600 },
      },
    });
  });

  it('says that somebody can work from anywhere', () => {
    const job = { ...JOB, workplace: 'remote' as const };

    expect(describeJob(job, 'Tidewater')['jobLocationType']).toBe(
      'TELECOMMUTE',
    );
  });
});
