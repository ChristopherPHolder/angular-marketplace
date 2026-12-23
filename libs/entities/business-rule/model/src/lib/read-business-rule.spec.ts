import { readBusinessRule } from './read-business-rule';
import {
  businessRuleWords,
  selectBusinessRules,
} from './select-business-rules';
import type { BusinessRule } from './business-rule';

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

describe(readBusinessRule, () => {
  it('reads what we send, and nothing else', () => {
    expect(readBusinessRule({ ...businessRule, surprise: true })).toEqual(
      businessRule,
    );
  });

  it('refuses it without name', () => {
    expect(
      readBusinessRule({ ...businessRule, name: undefined }),
    ).toBeUndefined();
    expect(
      readBusinessRule({ ...businessRule, status: 'made-up' }),
    ).toBeUndefined();
    expect(readBusinessRule('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readBusinessRule({ ...businessRule, validFrom: Symbol() })).toEqual(
      businessRule,
    );
  });
});

describe(selectBusinessRules, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...businessRule,
      id: `demo:${id}`,
    }));
    const all = [businessRule, ...others];

    expect(businessRuleWords(businessRule)).toContain(
      'Free delivery over fifty',
    );
    expect(
      selectBusinessRules(all, { text: 'free', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectBusinessRules(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectBusinessRules(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
