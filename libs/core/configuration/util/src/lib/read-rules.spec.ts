import { defineOptions } from './options/define-options';
import { wholeNumber } from './options/option-fields';
import { readRules } from './read-rules';

const RULES = defineOptions({
  returnDays: wholeNumber({ standard: 14, min: 0, max: 365 }, 'Days'),
  warranty: wholeNumber({ standard: 12, min: 0, max: 60 }, 'Months'),
});

describe(readRules, () => {
  it('takes what the market does differently', () => {
    const rules = {
      'purchase/contracts': { returnDays: 30 },
      'purchase/checkout': { warranty: 24 },
    };

    expect(readRules({ rules }, 'purchase/contracts', RULES)).toEqual({
      returnDays: 30,
      warranty: 12,
    });
  });

  it('knows what is usual for a market that says nothing', () => {
    expect(readRules({}, 'purchase/contracts', RULES)).toEqual(RULES.standard);
  });
});
