import type { JobApplication } from './job-application';
import {
  applicationProblem,
  averageScore,
  canJobApplicationBecome,
  daysWaiting,
  isAnswerLate,
  isJobApplicationOpen,
  nextJobApplicationStatuses,
} from './job-application-rules';

const jobApplication: JobApplication = {
  id: 'demo:1',
  status: 'new',
  jobId: 'demo:1',
  jobName: 'Somebody',
  name: 'Tamsin Marsh',
  email: 'ada@mail.invalid',
  answers: [{ question: 'When could you start?', answer: 'In March' }],
  source: 'site',
  mayKeep: false,
  appliedAt: '2026-03-09T12:00:00Z',
  updatedAt: '2026-03-09T12:00:00Z',
  deleteAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<JobApplication> = {}): JobApplication => ({
  ...jobApplication,
  ...changes,
});

describe('the rules of an applicant', () => {
  it('goes from new only where it may', () => {
    const one = create({ status: 'new' });

    expect(nextJobApplicationStatuses(one)).toEqual([
      'screening',
      'rejected',
      'withdrawn',
    ]);
    expect(canJobApplicationBecome(one, 'screening')).toBe(true);
    expect(canJobApplicationBecome(one, 'interview')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isJobApplicationOpen(create({ status: 'new' }))).toBe(true);
    expect(isJobApplicationOpen(create({ status: 'hired' }))).toBe(false);
  });

  const now = new Date('2026-03-20T12:00:00Z');
  const score = {
    byId: 'demo:3',
    byName: 'Noor Vale',
    about: 'Experience',
    score: 4,
  };

  it('notices who waits too long for an answer', () => {
    const waiting = {
      status: 'screening',
      updatedAt: '2026-03-09T12:00:00Z',
    } as const;

    expect(daysWaiting(waiting, now)).toBe(11);
    expect(isAnswerLate(waiting, now)).toBe(true);
    expect(
      isAnswerLate({ ...waiting, updatedAt: '2026-03-10T12:00:00Z' }, now),
    ).toBe(false);
    expect(isAnswerLate({ ...waiting, status: 'rejected' }, now)).toBe(false);
    expect(isAnswerLate({ ...waiting, status: 'hired' }, now)).toBe(false);
  });

  it('gives everybody who met them the same weight', () => {
    const scores = [
      score,
      { ...score, about: 'Curiosity' },
      { ...score, byId: 'demo:4', score: 2 },
    ];

    expect(averageScore(scores)).toBe(3);
    expect(averageScore([])).toBeUndefined();
  });

  it('is never decided without a word', () => {
    expect(
      applicationProblem(create({ status: 'rejected', reason: ' ' })),
    ).toBe('Say why, so that nobody has to guess later');
    expect(
      applicationProblem(
        create({ status: 'rejected', reason: 'Too far away' }),
      ),
    ).toBeUndefined();
    expect(applicationProblem(create({ status: 'offer', scores: [] }))).toBe(
      'Somebody has to say what they think first',
    );
    expect(
      applicationProblem(create({ status: 'offer', scores: [score] })),
    ).toBeUndefined();
  });
});
