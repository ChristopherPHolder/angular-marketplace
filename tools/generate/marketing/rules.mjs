/**
 * What is special about each of them, like ../entities/rules.mjs. `<entity>Problem()`
 * says why something can't be like it is: forms ask it before they send, and
 * whoever keeps it asks again.
 */
export const MARKETING_RULES = {
  job: {
    exports: ['daysToApply', 'isJobTaking', 'jobProblem', 'jobsLike'],
    code: `
const DAY = 86_400_000;

/** Whether somebody can still apply. */
export function isJobTaking({ status, closesAt }: Pick<Job, 'status' | 'closesAt'>, now = new Date()): boolean {
  return status === 'open' && (!closesAt || Date.parse(closesAt) > now.getTime());
}

/** Whole days that are left, or nothing for one without a last day. */
export function daysToApply({ closesAt }: Pick<Job, 'closesAt'>, now = new Date()): number | undefined {
  return closesAt ? Math.max(0, Math.ceil((Date.parse(closesAt) - now.getTime()) / DAY)) : undefined;
}

/** Others for somebody who looks at this one: the same team counts more than the same city. */
export function jobsLike(job: Job, all: readonly Job[], count = 3): readonly Job[] {
  const nearness = (other: Job) =>
    (other.team === job.team ? 4 : 0) + (other.city === job.city ? 2 : 0) + (other.level === job.level ? 1 : 0);
  return all
    .filter((other) => other.id !== job.id && nearness(other) > 0)
    .sort((a, b) => nearness(b) - nearness(a))
    .slice(0, count);
}

/** Why it can't be like this. */
export function jobProblem({ status, payFrom, payTo, tasks, publishedAt, closesAt }: Job): string | undefined {
  if (payTo.amount < payFrom.amount) return 'The highest pay is below the lowest';
  if (status === 'open' && payTo.amount <= 0) return 'Say what it pays before you publish it';
  if (status === 'open' && !tasks.length) return 'Say what people do before you publish it';
  if (publishedAt && closesAt && Date.parse(closesAt) < Date.parse(publishedAt)) return 'Nobody could apply in time';
  return undefined;
}`,
    tests: `
  const now = new Date('2026-03-09T12:00:00Z');
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('takes applications until its last day', () => {
    expect(isJobTaking({ status: 'open', closesAt: '2026-03-10T12:00:00Z' }, now)).toBe(true);
    expect(isJobTaking({ status: 'open' }, now)).toBe(true);
    expect(isJobTaking({ status: 'open', closesAt: '2026-03-08T12:00:00Z' }, now)).toBe(false);
    expect(isJobTaking({ status: 'paused' }, now)).toBe(false);
  });

  it('counts the days that are left', () => {
    expect(daysToApply({ closesAt: '2026-03-11T00:00:00Z' }, now)).toBe(2);
    expect(daysToApply({ closesAt: '2026-03-01T00:00:00Z' }, now)).toBe(0);
    expect(daysToApply({}, now)).toBeUndefined();
  });

  it('says what it pays before anybody sees it', () => {
    const job = create({ status: 'open', tasks: ['Plan the week'], payFrom: euros(3000), payTo: euros(3500), closesAt: undefined });

    expect(jobProblem(job)).toBeUndefined();
    expect(jobProblem({ ...job, payTo: euros(2000) })).toBe('The highest pay is below the lowest');
    expect(jobProblem({ ...job, payFrom: euros(0), payTo: euros(0) })).toBe('Say what it pays before you publish it');
    expect(jobProblem({ ...job, tasks: [] })).toBe('Say what people do before you publish it');
  });

  it('finds the ones most like it first', () => {
    const job = create({ id: 'demo:1', team: 'product', city: 'Eastmere', level: 'some' });
    const others = [
      create({ id: 'demo:2', team: 'care', city: 'Eastmere', level: 'senior' }),
      create({ id: 'demo:3', team: 'product', city: 'Westbrook', level: 'senior' }),
      create({ id: 'demo:4', team: 'finance', city: 'Westbrook', level: 'senior' }),
    ];

    expect(jobsLike(job, [job, ...others]).map(({ id }) => id)).toEqual(['demo:3', 'demo:2']);
  });`,
  },

  'job-application': {
    types: ['ApplicationScore'],
    exports: [
      'applicationProblem',
      'averageScore',
      'daysWaiting',
      'isAnswerLate',
    ],
    code: `
const DAY = 86_400_000;
/** Everybody gets an answer within so many days. */
const ANSWER_WITHIN = 10;

type Waiting = Pick<JobApplication, 'status' | 'updatedAt'>;

/** Since something last happened. Nothing once it is decided. */
export function daysWaiting({ status, updatedAt }: Waiting, now = new Date()): number | undefined {
  if (!isJobApplicationOpen({ status })) return undefined;
  return Math.max(0, Math.floor((now.getTime() - Date.parse(updatedAt)) / DAY));
}

export function isAnswerLate(application: Waiting, now = new Date(), within = ANSWER_WITHIN): boolean {
  return (daysWaiting(application, now) ?? 0) > within;
}

/** Everybody counts the same, however many things they said something about. */
export function averageScore(scores: readonly ApplicationScore[] = []): number | undefined {
  const people = new Map<string, number[]>();
  for (const { byId, score } of scores) people.set(byId, [...(people.get(byId) ?? []), score]);
  if (!people.size) return undefined;
  const averageOf = (all: readonly number[]) => all.reduce((sum, one) => sum + one, 0) / all.length;
  return Math.round(averageOf([...people.values()].map(averageOf)) * 10) / 10;
}

/** Why it can't be like this. */
export function applicationProblem({ status, reason, scores }: JobApplication): string | undefined {
  if (status === 'rejected' && !reason?.trim()) return 'Say why, so that nobody has to guess later';
  if (status === 'offer' && !scores?.length) return 'Somebody has to say what they think first';
  return undefined;
}`,
    tests: `
  const now = new Date('2026-03-20T12:00:00Z');
  const score = { byId: 'demo:3', byName: 'Noor Vale', about: 'Experience', score: 4 };

  it('notices who waits too long for an answer', () => {
    const waiting = { status: 'screening', updatedAt: '2026-03-09T12:00:00Z' } as const;

    expect(daysWaiting(waiting, now)).toBe(11);
    expect(isAnswerLate(waiting, now)).toBe(true);
    expect(isAnswerLate({ ...waiting, updatedAt: '2026-03-10T12:00:00Z' }, now)).toBe(false);
    expect(isAnswerLate({ ...waiting, status: 'rejected' }, now)).toBe(false);
    expect(isAnswerLate({ ...waiting, status: 'hired' }, now)).toBe(false);
  });

  it('gives everybody who met them the same weight', () => {
    const scores = [score, { ...score, about: 'Curiosity' }, { ...score, byId: 'demo:4', score: 2 }];

    expect(averageScore(scores)).toBe(3);
    expect(averageScore([])).toBeUndefined();
  });

  it('is never decided without a word', () => {
    expect(applicationProblem(create({ status: 'rejected', reason: ' ' }))).toBe('Say why, so that nobody has to guess later');
    expect(applicationProblem(create({ status: 'rejected', reason: 'Too far away' }))).toBeUndefined();
    expect(applicationProblem(create({ status: 'offer', scores: [] }))).toBe('Somebody has to say what they think first');
    expect(applicationProblem(create({ status: 'offer', scores: [score] }))).toBeUndefined();
  });`,
  },
};
