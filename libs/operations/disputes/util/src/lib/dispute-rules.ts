import type { FormSchema } from '@marketplace/core/forms/util';

/** What a market wants when two sides don't agree. Every market has its own. */
export interface DisputeRules {
  /** In whole units of the market's currency. Up to here nobody argues. 0 turns it off. */
  readonly smallAmount: number;
  /** After it arrived, so long may somebody change their mind. */
  readonly daysToReturn: number;
  /** A parcel counts as lost when it is so many days late. */
  readonly daysUntilLost: number;
  /** More claims by one person within a year are unusual. */
  readonly manyClaims: number;
}

export const DISPUTE_RULES_DEFAULTS: DisputeRules = {
  smallAmount: 15,
  daysToReturn: 14,
  daysUntilLost: 7,
  manyClaims: 4,
};

/** The same rules as a form asks for them. */
export const DISPUTE_RULES_FORM: FormSchema = {
  fields: [
    {
      name: 'smallAmount',
      label: 'Give money back without asking up to',
      type: 'number',
      help: 'In the currency of this market. 0 if every claim needs a look.',
      required: true,
      min: 0,
      max: 1000,
    },
    {
      name: 'daysToReturn',
      label: 'People may change their mind for',
      type: 'number',
      unit: 'days',
      help: 'Counted from the day it arrived.',
      required: true,
      min: 0,
      max: 365,
    },
    {
      name: 'daysUntilLost',
      label: 'A parcel counts as lost when it is late for',
      type: 'number',
      unit: 'days',
      required: true,
      min: 1,
      max: 90,
    },
    {
      name: 'manyClaims',
      label: 'Unusually many claims by one person in a year',
      type: 'number',
      required: true,
      min: 2,
      max: 100,
    },
  ],
};

/** What was saved, with defaults for what is missing or isn't a number. */
export function readDisputeRules(
  saved: Readonly<Record<string, unknown>> = {},
): DisputeRules {
  const numbers = Object.entries(DISPUTE_RULES_DEFAULTS).map(
    ([name, usual]) => {
      const value = saved[name];
      const isFine =
        typeof value === 'number' && Number.isFinite(value) && value >= 0;
      return [name, isFine ? value : usual];
    },
  );
  return Object.fromEntries(numbers);
}
