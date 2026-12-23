import { readBudget } from './read-budget';
import { budgetWords, selectBudgets } from './select-budgets';
import type { Budget } from './budget';

const budget: Budget = {
  id: 'demo:1',
  status: 'planned',
  title: 'Office supplies',
  companyId: 'demo:1',
  companyName: 'Somebody',
  period: 'month',
  amount: { amount: 500, currency: 'EUR' },
  spent: { amount: 0, currency: 'EUR' },
  warnAt: 60,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
};

describe(readBudget, () => {
  it('reads what we send, and nothing else', () => {
    expect(readBudget({ ...budget, surprise: true })).toEqual(budget);
  });

  it('refuses it without title', () => {
    expect(readBudget({ ...budget, title: undefined })).toBeUndefined();
    expect(readBudget({ ...budget, status: 'made-up' })).toBeUndefined();
    expect(readBudget('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readBudget({ ...budget, team: Symbol() })).toEqual(budget);
  });
});

describe(selectBudgets, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...budget, id: `demo:${id}` }));
    const all = [budget, ...others];

    expect(budgetWords(budget)).toContain('Office supplies');
    expect(
      selectBudgets(all, { text: 'office', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectBudgets(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectBudgets(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
