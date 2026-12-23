import type { Plan } from './plan';
import {
  canPlanBecome,
  isPlanOpen,
  nextPlanStatuses,
  planProblem,
} from './plan-rules';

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
const create = (changes: Partial<Plan> = {}): Plan => ({
  ...chosenPlan,
  ...changes,
});

describe('the rules of a plan', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextPlanStatuses(one)).toEqual(['offered', 'retired']);
    expect(canPlanBecome(one, 'offered')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isPlanOpen(create({ status: 'draft' }))).toBe(true);
    expect(isPlanOpen(create({ status: 'retired' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(planProblem(create({ status: 'offered', features: [] }))).toBe(
      'Say what is in it',
    );
    expect(planProblem(create({ status: 'offered' }))).toBeUndefined();
  });
});
