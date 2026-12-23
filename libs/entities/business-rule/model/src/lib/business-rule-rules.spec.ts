import type { BusinessRule } from './business-rule';
import {
  businessRuleProblem,
  canBusinessRuleBecome,
  isBusinessRuleOpen,
  nextBusinessRuleStatuses,
} from './business-rule-rules';

const businessRule: BusinessRule = {
  id: 'demo:1',
  status: 'draft',
  name: 'Free delivery over fifty',
  area: 'pricing',
  condition: 'The bag is worth more than 50',
  outcome: 'Delivery costs nothing',
  priority: 1,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  matches: 0,
};
const create = (changes: Partial<BusinessRule> = {}): BusinessRule => ({
  ...businessRule,
  ...changes,
});

describe('the rules of a rule', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextBusinessRuleStatuses(one)).toEqual(['testing', 'off']);
    expect(canBusinessRuleBecome(one, 'testing')).toBe(true);
    expect(canBusinessRuleBecome(one, 'live')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isBusinessRuleOpen(create({ status: 'draft' }))).toBe(true);
    expect(isBusinessRuleOpen(create({ status: 'live' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(businessRuleProblem(create({ condition: ' ' }))).toBe(
      'Say when it applies and what happens then',
    );
    expect(businessRuleProblem(create({}))).toBeUndefined();
  });
});
