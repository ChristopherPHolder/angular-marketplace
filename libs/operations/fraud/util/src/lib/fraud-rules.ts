import { PAYMENT_METHOD_OPTIONS } from '@marketplace/entities/payment/model';
import { PaymentFacts } from './payment-facts';

export type FactName = keyof PaymentFacts;

/** What a rule can be about, as a rule builder asks for it. */
export interface FraudFact {
  readonly name: FactName;
  readonly label: string;
  readonly type: 'number' | 'choice';
  readonly options?: readonly {
    readonly value: string;
    readonly label: string;
  }[];
  readonly unit?: string;
  readonly group: string;
}

/** One line: the amount is more than 200. */
export interface FraudCondition {
  readonly field: string;
  readonly comparison: string;
  readonly value?: string | number;
}

export interface FraudConditions {
  readonly match: 'all' | 'any';
  readonly rules: readonly (FraudCondition | FraudConditions)[];
}

export interface FraudRule {
  readonly id: string;
  readonly name: string;
  readonly isOn: boolean;
  /** How much it adds. From 100 points on, one rule is enough. */
  readonly points: number;
  readonly when: FraudConditions;
}

export interface FraudRules {
  readonly rules: readonly FraudRule[];
  /** From so many points on somebody looks at it. */
  readonly lookFrom: number;
}

export const FRAUD_FACTS: readonly FraudFact[] = [
  { name: 'amount', label: 'Amount', type: 'number', group: 'The payment' },
  {
    name: 'method',
    label: 'Paid with',
    type: 'choice',
    options: PAYMENT_METHOD_OPTIONS.map(({ value, label }) => ({
      value,
      label,
    })),
    group: 'The payment',
  },
  {
    name: 'risk',
    label: 'Doubts of the bank',
    type: 'number',
    unit: 'of 100',
    group: 'The payment',
  },
  {
    name: 'timesUsual',
    label: 'Compared with what they usually pay',
    type: 'number',
    unit: 'times',
    group: 'The payment',
  },
  {
    name: 'accountAge',
    label: 'Joined before',
    type: 'number',
    unit: 'days',
    group: 'The account',
  },
  {
    name: 'verified',
    label: 'Checked who they are',
    type: 'choice',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
    ],
    group: 'The account',
  },
  {
    name: 'paymentsToday',
    label: 'Payments within a day',
    type: 'number',
    group: 'The account',
  },
  {
    name: 'failedBefore',
    label: 'Failed payments before',
    type: 'number',
    group: 'The account',
  },
  {
    name: 'sharedMeans',
    label: 'Others with the same card or bank account',
    type: 'number',
    group: 'Others',
  },
  {
    name: 'sharedAddress',
    label: 'Others with the same address',
    type: 'number',
    group: 'Others',
  },
];

export const FRAUD_COMPARISONS = [
  { value: 'more', label: 'is more than', types: ['number'] },
  { value: 'less', label: 'is less than', types: ['number'] },
  { value: 'equal', label: 'is', types: ['number', 'choice'] },
  { value: 'different', label: 'is not', types: ['number', 'choice'] },
] as const;

const about = (
  field: FactName,
  comparison: 'more' | 'less' | 'equal',
  value: string | number,
): FraudCondition => ({ field, comparison, value });

export const FRAUD_RULES_DEFAULTS: FraudRules = {
  lookFrom: 50,
  rules: [
    {
      id: 'shared-means',
      name: 'Several accounts, one card',
      isOn: true,
      points: 40,
      when: { match: 'all', rules: [about('sharedMeans', 'more', 0)] },
    },
    {
      id: 'new-and-large',
      name: 'New here, and a lot of money',
      isOn: true,
      points: 35,
      when: {
        match: 'all',
        rules: [about('accountAge', 'less', 7), about('amount', 'more', 150)],
      },
    },
    {
      id: 'in-a-hurry',
      name: 'Many payments in one day',
      isOn: true,
      points: 25,
      when: { match: 'all', rules: [about('paymentsToday', 'more', 3)] },
    },
    {
      id: 'bank-doubts',
      name: 'The bank has doubts',
      isOn: true,
      points: 35,
      when: { match: 'all', rules: [about('risk', 'more', 75)] },
    },
    {
      id: 'unusual',
      name: 'Much more than usual',
      isOn: true,
      points: 20,
      when: { match: 'all', rules: [about('timesUsual', 'more', 5)] },
    },
    {
      id: 'shared-address',
      name: 'Several accounts, one address',
      isOn: true,
      points: 15,
      when: { match: 'all', rules: [about('sharedAddress', 'more', 0)] },
    },
  ],
};

const isGroup = (
  one: FraudCondition | FraudConditions,
): one is FraudConditions => 'rules' in one;

/** An empty group is never true, so a rule nobody finished finds nobody. */
export function isTrue(
  { match, rules }: FraudConditions,
  facts: PaymentFacts,
): boolean {
  const check = (one: FraudCondition | FraudConditions): boolean =>
    isGroup(one) ? isTrue(one, facts) : compare(one, facts);
  if (!rules.length) return false;
  return match === 'all' ? rules.every(check) : rules.some(check);
}

function compare(
  { field, comparison, value }: FraudCondition,
  facts: PaymentFacts,
): boolean {
  const known = facts[field as FactName];
  if (known === undefined || value === undefined) return false;
  switch (comparison) {
    case 'more':
      return Number(known) > Number(value);
    case 'less':
      return Number(known) < Number(value);
    case 'different':
      return String(known) !== String(value);
    default:
      return String(known) === String(value);
  }
}

/**
 * A condition as a sentence: "Amount is more than 150 and Joined before is less
 * than 7 days".
 * @param write puts a text into the language of whoever reads it
 */
export function inWords(
  { match, rules }: FraudConditions,
  write: (text: string) => string = (text) => text,
): string {
  const lines = rules.map((one) => {
    if (isGroup(one)) return `(${inWords(one, write)})`;
    const fact = FRAUD_FACTS.find(({ name }) => name === one.field);
    const comparison = FRAUD_COMPARISONS.find(
      ({ value }) => value === one.comparison,
    );
    const answer = fact?.options?.find(({ value }) => value === one.value);
    return [
      write(fact?.label ?? one.field),
      write(comparison?.label ?? one.comparison),
      answer ? write(answer.label) : String(one.value ?? ''),
      fact?.unit && write(fact.unit),
    ]
      .filter(Boolean)
      .join(' ');
  });
  return lines.join(` ${write(match === 'all' ? 'and' : 'or')} `);
}

/** What speaks against a payment, what counts most first. */
export interface RiskScore {
  /** From 0 to 100. */
  readonly score: number;
  readonly hits: readonly Pick<FraudRule, 'id' | 'name' | 'points'>[];
}

export function scoreOf(
  facts: PaymentFacts,
  { rules }: Pick<FraudRules, 'rules'>,
): RiskScore {
  const hits = rules
    .filter(({ isOn, when }) => isOn && isTrue(when, facts))
    .map(({ id, name, points }) => ({ id, name, points }))
    .sort((a, b) => b.points - a.points);
  const sum = hits.reduce((all, { points }) => all + points, 0);
  return { score: Math.min(100, sum), hits };
}

const MOST_RULES = 40;

/** Whatever was saved, as rules. What nobody understands is left out. */
export function readFraudRules(saved: unknown): FraudRules {
  const { rules, lookFrom } = (saved ?? {}) as Partial<FraudRules>;
  if (!Array.isArray(rules)) return FRAUD_RULES_DEFAULTS;
  return {
    lookFrom: between(lookFrom, 1, 100, FRAUD_RULES_DEFAULTS.lookFrom),
    rules: (rules as readonly Partial<FraudRule>[])
      .filter((one) => one?.id && one.when)
      .slice(0, MOST_RULES)
      .map((one) => ({
        id: String(one.id),
        name: String(one.name ?? ''),
        isOn: one.isOn !== false,
        points: between(one.points, 0, 100, 0),
        when: readConditions(one.when),
      })),
  };
}

function readConditions(saved: Partial<FraudConditions> = {}): FraudConditions {
  const rules = Array.isArray(saved.rules) ? saved.rules : [];
  return {
    match: saved.match === 'any' ? 'any' : 'all',
    rules: (rules as FraudConditions['rules']).flatMap(
      (one): FraudConditions['rules'] =>
        isGroup(one)
          ? [readConditions(one)]
          : FRAUD_FACTS.some(({ name }) => name === one.field)
            ? [
                {
                  field: one.field,
                  comparison: one.comparison,
                  value: one.value,
                },
              ]
            : [],
    ),
  };
}

function between(
  value: unknown,
  least: number,
  most: number,
  otherwise: number,
): number {
  const number = Number(value);
  return Number.isFinite(number) && value !== undefined
    ? Math.min(most, Math.max(least, Math.round(number)))
    : otherwise;
}
