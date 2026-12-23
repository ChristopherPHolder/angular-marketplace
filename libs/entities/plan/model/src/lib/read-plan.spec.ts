import { readPlan } from './read-plan';
import { planWords, selectPlans } from './select-plans';
import type { Plan } from './plan';

const chosenPlan: Plan = {
  id: 'demo:1',
  status: 'draft',
  name: 'Starter box',
  price: { amount: 4, currency: 'EUR' },
  period: 'month',
  features: ['Free delivery'],
  trialDays: 0,
  subscribers: 0,
};

describe(readPlan, () => {
  it('reads what we send, and nothing else', () => {
    expect(readPlan({ ...chosenPlan, surprise: true })).toEqual(chosenPlan);
  });

  it('refuses it without name', () => {
    expect(readPlan({ ...chosenPlan, name: undefined })).toBeUndefined();
    expect(readPlan({ ...chosenPlan, status: 'made-up' })).toBeUndefined();
    expect(readPlan('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readPlan({ ...chosenPlan, summary: Symbol() })).toEqual(chosenPlan);
  });
});

describe(selectPlans, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...chosenPlan, id: `demo:${id}` }));
    const all = [chosenPlan, ...others];

    expect(planWords(chosenPlan)).toContain('Starter box');
    expect(
      selectPlans(all, { text: 'starter', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectPlans(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectPlans(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
