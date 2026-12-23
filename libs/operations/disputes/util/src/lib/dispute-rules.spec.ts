import { DISPUTE_RULES_DEFAULTS, readDisputeRules } from './dispute-rules';

describe(readDisputeRules, () => {
  it('starts with rules that make sense anywhere', () => {
    expect(readDisputeRules()).toEqual(DISPUTE_RULES_DEFAULTS);
  });

  it('keeps what a market chose, and nothing that makes no sense', () => {
    expect(
      readDisputeRules({ smallAmount: 0, daysToReturn: 'a month' }),
    ).toEqual({ ...DISPUTE_RULES_DEFAULTS, smallAmount: 0 });
  });
});
