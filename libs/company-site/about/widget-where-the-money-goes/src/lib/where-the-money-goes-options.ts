/** A part of the price, or of what the company keeps. */
export interface MoneyShare {
  readonly label: string;
  /** Of the price, or of what the company keeps. */
  readonly percent: number;
  readonly note?: string;
}

/** What a market can choose about this widget. */
export interface WhereTheMoneyGoesOptions {
  readonly heading: string;
  readonly text: string;
  /** The price people see first. */
  readonly amount: number;
  readonly lowest: number;
  readonly highest: number;
  /** Who gets the rest of the price, usually nearly all of it. */
  readonly sellerLabel: string;
  /** What somebody else takes of the price, such as whoever moves the money. */
  readonly others: readonly MoneyShare[];
  /** What the company takes of the price. */
  readonly ownPercent: number;
  readonly ownLabel: string;
  /** What the company does with its part. */
  readonly uses: readonly MoneyShare[];
  /** What is left when all of that is paid. */
  readonly profitLabel: string;
}

export const WHERE_THE_MONEY_GOES_DEFAULTS: WhereTheMoneyGoesOptions = {
  heading: 'Where your money goes',
  text: 'We earn something when a trade works out, and nothing when it doesn’t. Move the price to see who gets what.',
  amount: 100,
  lowest: 10,
  highest: 1000,
  sellerLabel: 'The seller',
  others: [
    {
      label: 'Payment provider',
      percent: 1.4,
      note: 'For moving the money, and holding it until all is well',
    },
  ],
  ownPercent: 7,
  ownLabel: '{company}',
  uses: [
    {
      label: 'People who help',
      percent: 34,
      note: 'Customer service and checks',
    },
    { label: 'Building it', percent: 28, note: 'Software, servers and design' },
    { label: 'Being found', percent: 18, note: 'So that sellers have buyers' },
    { label: 'What went wrong', percent: 9, note: 'Refunds we pay ourselves' },
  ],
  profitLabel: 'What we keep',
};

/** Fills the gaps. */
export function readWhereTheMoneyGoesOptions(
  options: Partial<WhereTheMoneyGoesOptions> = {},
): WhereTheMoneyGoesOptions {
  return { ...WHERE_THE_MONEY_GOES_DEFAULTS, ...options };
}
