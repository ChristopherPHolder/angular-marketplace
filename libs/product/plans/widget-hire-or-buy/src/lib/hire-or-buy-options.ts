/** One line in the studio. */
export interface HireOrBuyPlan {
  readonly name: string;
  readonly price: number;
  readonly text: string;
  readonly includes: string;
}

/** What a market can choose about this widget. */
export interface HireOrBuyOptions {
  readonly title: string;
  readonly plans: readonly HireOrBuyPlan[];
}

export const HIRE_OR_BUY_DEFAULTS: HireOrBuyOptions = {
  title: 'Hire or buy?',
  plans: [
    {
      name: 'Hire for a day',
      price: 25,
      text: 'For one job',
      includes: 'Ready the same day; Nothing to store',
    },
    {
      name: 'Hire for a month',
      price: 180,
      text: 'For a whole project',
      includes: 'Swapped if it breaks; Nothing to repair',
    },
    {
      name: 'Buy it',
      price: 600,
      text: 'For regular use',
      includes: 'Yours to keep; Sell it later',
    },
  ],
};

/** Fills the gaps. */
export function readHireOrBuyOptions(
  options: Partial<HireOrBuyOptions> = {},
): HireOrBuyOptions {
  return { ...HIRE_OR_BUY_DEFAULTS, ...options };
}
