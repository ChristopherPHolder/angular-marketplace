import type { Case } from './case';
import {
  canCaseBecome,
  isCaseLate,
  isCaseOpen,
  nextCaseStatuses,
  nextCases,
} from './case-rules';

const supportCase: Case = {
  id: 'demo:1',
  status: 'new',
  number: 'C-501',
  subject: 'I can’t sign in',
  text: 'I tried it twice and get the same message.',
  topic: 'account',
  priority: 'low',
  openedById: 'demo:1',
  openedByName: 'Somebody',
  openedAt: '2026-03-09T12:00:00Z',
  updatedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Case> = {}): Case => ({
  ...supportCase,
  ...changes,
});

describe('the rules of a case', () => {
  it('goes from new only where it may', () => {
    const one = create({ status: 'new' });

    expect(nextCaseStatuses(one)).toEqual(['open', 'solved']);
    expect(canCaseBecome(one, 'open')).toBe(true);
    expect(canCaseBecome(one, 'waiting')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCaseOpen(create({ status: 'new' }))).toBe(true);
    expect(isCaseOpen(create({ status: 'closed' }))).toBe(false);
  });

  it('is late when we are the ones to answer', () => {
    const late = { answerBy: '2026-03-08T12:00:00Z' };
    const now = new Date('2026-03-09T12:00:00Z');

    expect(isCaseLate(create({ ...late, status: 'open' }), now)).toBe(true);
    expect(isCaseLate(create({ ...late, status: 'waiting' }), now)).toBe(false);
  });

  it('puts the urgent ones first in the queue', () => {
    const cases = [
      create({ id: 'demo:1', openedAt: '2026-03-01T12:00:00Z' }),
      create({ id: 'demo:2', priority: 'urgent' }),
      create({ id: 'demo:3', status: 'closed' }),
    ];

    expect(nextCases(cases).map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });
});
