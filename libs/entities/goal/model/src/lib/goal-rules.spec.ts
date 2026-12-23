import type { Goal } from './goal';
import {
  canGoalBecome,
  goalProblem,
  goalProgress,
  isGoalOpen,
  nextGoalStatuses,
} from './goal-rules';

const goal: Goal = {
  id: 'demo:1',
  status: 'on-track',
  title: 'Answer within a day',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  measure: 'Answers',
  target: 10,
  current: 0,
  dueAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Goal> = {}): Goal => ({ ...goal, ...changes });

describe('the rules of a goal', () => {
  it('goes from on-track only where it may', () => {
    const one = create({ status: 'on-track' });

    expect(nextGoalStatuses(one)).toEqual(['at-risk', 'reached', 'dropped']);
    expect(canGoalBecome(one, 'at-risk')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isGoalOpen(create({ status: 'on-track' }))).toBe(true);
    expect(isGoalOpen(create({ status: 'reached' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(goalProblem(create({ target: 0 }))).toBe('Say what to reach');
    expect(goalProblem(create({ target: 5 }))).toBeUndefined();
  });

  it('counts how far it is, never past the end', () => {
    expect(goalProgress({ current: 5, target: 20 })).toBe(25);
    expect(goalProgress({ current: 30, target: 20 })).toBe(100);
  });
});
