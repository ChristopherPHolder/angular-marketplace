import type { PlanPrice } from '@marketplace/company-site/pricing/util';

/** What a seller can choose. */
export interface Plan extends PlanPrice {
  readonly name: string;
  readonly text?: string;
}

/** One thing, and how much of it is in each plan: `yes`, `no` or a word. */
export interface PlanFeature {
  readonly name: string;
  readonly values: readonly string[];
}

/** What a market can choose about this widget. */
export interface PlansOptions {
  readonly heading: string;
  readonly text: string;
  /** From the smallest to the largest. */
  readonly plans: readonly Plan[];
  /** What is in them, line by line. */
  readonly features: readonly PlanFeature[];
  /** Asks how much somebody sells, and shows which plan costs least. */
  readonly givesAdvice: boolean;
  /** Where somebody starts with a plan. */
  readonly startPath: string;
  readonly startLabel: string;
}

export const PLANS_DEFAULTS: PlansOptions = {
  heading: 'Pay for what you sell',
  text: 'Buying costs nothing. Sellers choose a plan, and can change it every month.',
  plans: [
    {
      name: 'Basic',
      text: 'For whoever sells now and then.',
      monthly: 0,
      percent: 8,
      perSale: 0.35,
    },
    {
      name: 'Plus',
      text: 'For whoever sells every week.',
      monthly: 29,
      yearly: 24,
      percent: 5,
      perSale: 0.25,
    },
    {
      name: 'Pro',
      text: 'For whoever lives from it.',
      monthly: 99,
      yearly: 82,
      percent: 3,
      perSale: 0.15,
    },
  ],
  features: [
    {
      name: 'Things for sale at once',
      values: ['25', '500', 'As many as you like'],
    },
    { name: 'A page of your own', values: ['yes', 'yes', 'yes'] },
    { name: 'Offers and discounts', values: ['no', 'yes', 'yes'] },
    { name: 'Changing many at once', values: ['no', 'yes', 'yes'] },
    { name: 'People who work with you', values: ['1', '3', '20'] },
    { name: 'Connecting your own systems', values: ['no', 'no', 'yes'] },
    {
      name: 'An answer from us within',
      values: ['2 days', '1 day', '2 hours'],
    },
  ],
  givesAdvice: true,
  startPath: 'selling/home',
  startLabel: 'Start with {plan}',
};

/** Fills the gaps. */
export function readPlansOptions(
  options: Partial<PlansOptions> = {},
): PlansOptions {
  return { ...PLANS_DEFAULTS, ...options };
}
