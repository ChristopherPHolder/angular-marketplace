import {
  FRAUD_RULES_DEFAULTS,
  FraudConditions,
  inWords,
  isTrue,
  readFraudRules,
  scoreOf,
} from './fraud-rules';
import { PaymentFacts } from './payment-facts';
import { PastPayment, tryRules } from './try-rules';

const create = (changes: Partial<PaymentFacts> = {}): PaymentFacts => ({
  amount: 40,
  method: 'card',
  risk: 5,
  accountAge: 300,
  verified: 'yes',
  paymentsToday: 1,
  failedBefore: 0,
  timesUsual: 1,
  sharedMeans: 0,
  sharedAddress: 0,
  ...changes,
});

describe(isTrue, () => {
  const isMore = { field: 'amount', comparison: 'more', value: 100 };
  const isNew = { field: 'accountAge', comparison: 'less', value: 7 };

  it.each([
    ['all', { amount: 200, accountAge: 2 }, true],
    ['all', { amount: 200 }, false],
    ['any', { amount: 200 }, true],
    ['any', {}, false],
  ] as const)(
    'wants %s of its lines for %o: %s',
    (match, changes, expected) => {
      expect(isTrue({ match, rules: [isMore, isNew] }, create(changes))).toBe(
        expected,
      );
    },
  );

  it('looks into groups', () => {
    const when: FraudConditions = {
      match: 'all',
      rules: [
        { field: 'method', comparison: 'different', value: 'wallet' },
        { match: 'any', rules: [isMore, isNew] },
      ],
    };

    expect(isTrue(when, create({ accountAge: 1 }))).toBe(true);
    expect(isTrue(when, create())).toBe(false);
  });

  it('finds nobody before somebody finished it', () => {
    expect(isTrue({ match: 'all', rules: [] }, create())).toBe(false);
  });
});

describe(inWords, () => {
  it('writes a condition the way people say it', () => {
    expect(
      inWords({
        match: 'all',
        rules: [
          { field: 'accountAge', comparison: 'less', value: 7 },
          {
            match: 'any',
            rules: [
              { field: 'method', comparison: 'equal', value: 'card' },
              { field: 'amount', comparison: 'more', value: 150 },
            ],
          },
        ],
      }),
    ).toBe(
      'Joined before is less than 7 days and (Paid with is Card or Amount is more than 150)',
    );
  });
});

describe(scoreOf, () => {
  it('adds up what speaks against it, up to 100', () => {
    const facts = create({
      sharedMeans: 2,
      risk: 90,
      accountAge: 1,
      amount: 500,
    });

    const { score, hits } = scoreOf(facts, FRAUD_RULES_DEFAULTS);

    expect(score).toBe(100);
    expect(hits.map(({ id }) => id)).toEqual([
      'shared-means',
      'new-and-large',
      'bank-doubts',
    ]);
  });

  it('leaves out rules that are off', () => {
    const rules = FRAUD_RULES_DEFAULTS.rules.map((rule) => ({
      ...rule,
      isOn: false,
    }));

    expect(scoreOf(create({ risk: 99 }), { rules }).score).toBe(0);
  });
});

describe(readFraudRules, () => {
  it('starts with the usual ones', () => {
    expect(readFraudRules({})).toEqual(FRAUD_RULES_DEFAULTS);
  });

  it('keeps rules as they were saved', () => {
    expect(
      readFraudRules(JSON.parse(JSON.stringify(FRAUD_RULES_DEFAULTS))),
    ).toEqual(FRAUD_RULES_DEFAULTS);
  });

  it('leaves out what nobody understands', () => {
    const { rules, lookFrom } = readFraudRules({
      lookFrom: 700,
      rules: [
        {},
        {
          id: 'mine',
          points: -5,
          when: {
            rules: [{ field: 'shoeSize', comparison: 'more', value: 1 }],
          },
        },
      ],
    });

    expect(lookFrom).toBe(100);
    expect(rules).toEqual([
      {
        id: 'mine',
        name: '',
        isOn: true,
        points: 0,
        when: { match: 'all', rules: [] },
      },
    ]);
  });
});

describe(tryRules, () => {
  const past = (
    id: string,
    wentWrong: boolean,
    changes: Partial<PaymentFacts>,
  ): PastPayment => ({
    id,
    reference: id,
    payerName: 'Ada',
    wentWrong,
    facts: create(changes),
  });

  it('says what would have been found, missed and disturbed for nothing', () => {
    const trial = tryRules(
      [
        past('caught', true, { sharedMeans: 1, sharedAddress: 1, amount: 90 }),
        past('missed', true, {}),
        past('alarm', false, { risk: 90, sharedMeans: 1 }),
        past('fine', false, {}),
      ],
      FRAUD_RULES_DEFAULTS,
      { ...FRAUD_RULES_DEFAULTS, lookFrom: 60 },
    );

    expect(trial).toMatchObject({
      payments: 4,
      found: 2,
      caught: 1,
      missed: 1,
      falseAlarms: 1,
      saved: 90,
    });
    expect(trial.hits.get('shared-means')).toBe(2);
    expect(trial.news.map(({ id }) => id)).toEqual(['caught']);
  });
});
