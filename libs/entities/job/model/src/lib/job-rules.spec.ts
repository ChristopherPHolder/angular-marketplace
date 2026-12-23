import type { Job } from './job';
import {
  canJobBecome,
  daysToApply,
  isJobOpen,
  isJobTaking,
  jobProblem,
  jobsLike,
  nextJobStatuses,
} from './job-rules';

const job: Job = {
  id: 'demo:1',
  status: 'draft',
  title: 'Warehouse lead',
  team: 'product',
  kind: 'full-time',
  workplace: 'on-site',
  level: 'starting',
  city: 'Eastmere',
  country: 'AT',
  summary: 'You make sure that every parcel leaves on the day it should.',
  about: 'You lead a team of eight and plan the week with them.',
  tasks: ['Plan the shifts'],
  skills: ['You like order'],
  offers: ['30 days off'],
  payFrom: { amount: 2000, currency: 'EUR' },
  payTo: { amount: 3600, currency: 'EUR' },
  hours: 16,
  questions: [
    {
      id: 'start',
      question: 'When could you start?',
      kind: 'text',
      required: false,
    },
  ],
  managerId: 'demo:1',
  managerName: 'Somebody',
  places: 1,
  applicants: 0,
};
const create = (changes: Partial<Job> = {}): Job => ({ ...job, ...changes });

describe('the rules of a job', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextJobStatuses(one)).toEqual(['open']);
    expect(canJobBecome(one, 'open')).toBe(true);
    expect(canJobBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isJobOpen(create({ status: 'draft' }))).toBe(true);
    expect(isJobOpen(create({ status: 'filled' }))).toBe(false);
  });

  const now = new Date('2026-03-09T12:00:00Z');
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('takes applications until its last day', () => {
    expect(
      isJobTaking({ status: 'open', closesAt: '2026-03-10T12:00:00Z' }, now),
    ).toBe(true);
    expect(isJobTaking({ status: 'open' }, now)).toBe(true);
    expect(
      isJobTaking({ status: 'open', closesAt: '2026-03-08T12:00:00Z' }, now),
    ).toBe(false);
    expect(isJobTaking({ status: 'paused' }, now)).toBe(false);
  });

  it('counts the days that are left', () => {
    expect(daysToApply({ closesAt: '2026-03-11T00:00:00Z' }, now)).toBe(2);
    expect(daysToApply({ closesAt: '2026-03-01T00:00:00Z' }, now)).toBe(0);
    expect(daysToApply({}, now)).toBeUndefined();
  });

  it('says what it pays before anybody sees it', () => {
    const job = create({
      status: 'open',
      tasks: ['Plan the week'],
      payFrom: euros(3000),
      payTo: euros(3500),
      closesAt: undefined,
    });

    expect(jobProblem(job)).toBeUndefined();
    expect(jobProblem({ ...job, payTo: euros(2000) })).toBe(
      'The highest pay is below the lowest',
    );
    expect(jobProblem({ ...job, payFrom: euros(0), payTo: euros(0) })).toBe(
      'Say what it pays before you publish it',
    );
    expect(jobProblem({ ...job, tasks: [] })).toBe(
      'Say what people do before you publish it',
    );
  });

  it('finds the ones most like it first', () => {
    const job = create({
      id: 'demo:1',
      team: 'product',
      city: 'Eastmere',
      level: 'some',
    });
    const others = [
      create({ id: 'demo:2', team: 'care', city: 'Eastmere', level: 'senior' }),
      create({
        id: 'demo:3',
        team: 'product',
        city: 'Westbrook',
        level: 'senior',
      }),
      create({
        id: 'demo:4',
        team: 'finance',
        city: 'Westbrook',
        level: 'senior',
      }),
    ];

    expect(jobsLike(job, [job, ...others]).map(({ id }) => id)).toEqual([
      'demo:3',
      'demo:2',
    ]);
  });
});
