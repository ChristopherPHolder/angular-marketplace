import { readGoal } from './read-goal';
import { goalWords, selectGoals } from './select-goals';
import type { Goal } from './goal';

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

describe(readGoal, () => {
  it('reads what we send, and nothing else', () => {
    expect(readGoal({ ...goal, surprise: true })).toEqual(goal);
  });

  it('refuses it without title', () => {
    expect(readGoal({ ...goal, title: undefined })).toBeUndefined();
    expect(readGoal({ ...goal, status: 'made-up' })).toBeUndefined();
    expect(readGoal('a text')).toBeUndefined();
  });
});

describe(selectGoals, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...goal, id: `demo:${id}` }));
    const all = [goal, ...others];

    expect(goalWords(goal)).toContain('Answer within a day');
    expect(
      selectGoals(all, { text: 'answer', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectGoals(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectGoals(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
