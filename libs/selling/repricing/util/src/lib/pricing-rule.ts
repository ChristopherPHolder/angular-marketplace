import type { Listing } from '@marketplace/entities/listing/model';

/** What a rule aims for. */
export type RuleGoal = 'match' | 'below' | 'above' | 'ages';

export type PriceEnding = 'any' | 'whole' | 'nine';

/** Changes prices by itself, inside of what its seller allows. */
export interface PricingRule {
  readonly id: string;
  readonly name: string;
  readonly active: boolean;
  /** Everything they sell, when left out. */
  readonly categoryId?: string;
  readonly goal: RuleGoal;
  /** How far below or above the others, or how much less each week. */
  readonly percent: number;
  /** Never below this share of what it cost at first, in percent. */
  readonly floor: number;
  /** Never above this share. */
  readonly ceiling: number;
  readonly ending: PriceEnding;
}

export const MOST_RULES = 20;

export const RULE_GOALS: readonly {
  readonly value: RuleGoal;
  readonly label: string;
  readonly hint: string;
}[] = [
  {
    value: 'match',
    label: 'Cost what others cost',
    hint: 'Follows the middle of the prices of others.',
  },
  {
    value: 'below',
    label: 'Cost a bit less',
    hint: 'Stays a few percent below the middle.',
  },
  {
    value: 'above',
    label: 'Cost a bit more',
    hint: 'For things in better shape than the others.',
  },
  {
    value: 'ages',
    label: 'Get cheaper with time',
    hint: 'Goes down each week until somebody buys it.',
  },
];

export const PRICE_ENDINGS: readonly {
  readonly value: PriceEnding;
  readonly label: string;
}[] = [
  { value: 'any', label: 'To the cent' },
  { value: 'whole', label: 'Whole amounts' },
  { value: 'nine', label: 'Ends with 9' },
];

export function newRule(id: string): PricingRule {
  return {
    id,
    name: '',
    active: true,
    goal: 'match',
    percent: 5,
    floor: 80,
    ceiling: 110,
    ending: 'whole',
  };
}

/** Why it can’t be saved yet, in English. */
export function ruleProblem(
  { id, name, goal, percent, floor, ceiling }: PricingRule,
  others: readonly PricingRule[],
): string | undefined {
  const called = name.trim().toLowerCase();
  if (!called) return 'Give it a name you find again';
  if (
    others.some(
      (one) => one.id !== id && one.name.trim().toLowerCase() === called,
    )
  )
    return 'Another one is called like that already';
  if (goal !== 'match' && !(percent > 0 && percent <= 50))
    return 'Choose between 1 and 50 percent';
  if (!(floor >= 10 && floor <= 100))
    return 'The lowest price has to be between 10 and 100 percent';
  if (!(ceiling >= 100 && ceiling <= 300))
    return 'The highest price has to be between 100 and 300 percent';
  return undefined;
}

/** Things with bids, or without a price of their own, are left alone. */
export function canRulePrice(
  rule: PricingRule,
  {
    status,
    saleMode,
    bids,
    categoryId,
  }: Pick<Listing, 'status' | 'saleMode' | 'bids' | 'categoryId'>,
): boolean {
  return (
    status === 'live' &&
    saleMode === 'fixed-price' &&
    !bids &&
    (!rule.categoryId || rule.categoryId === categoryId)
  );
}
