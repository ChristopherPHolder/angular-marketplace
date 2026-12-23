import {
  HOUSE_RULES_DEFAULTS,
  readHouseRules,
  toHouseRulesForm,
} from './house-rules';

describe(readHouseRules, () => {
  it('starts with rules that make sense anywhere', () => {
    expect(readHouseRules()).toEqual(HOUSE_RULES_DEFAULTS);
  });

  it('reads what the form saves', () => {
    const rules = {
      ...HOUSE_RULES_DEFAULTS,
      noContact: false,
      tooCheap: 0,
      words: [{ word: 'ivory', isForbidden: true }],
    };

    expect(readHouseRules(toHouseRulesForm(rules))).toEqual(rules);
  });

  it('does not trust what it is given', () => {
    const rules = readHouseRules({
      fewestPictures: 'many',
      words: ['', ' | Have a look'],
    });

    expect(rules).toMatchObject({ fewestPictures: 1, words: [] });
  });
});
