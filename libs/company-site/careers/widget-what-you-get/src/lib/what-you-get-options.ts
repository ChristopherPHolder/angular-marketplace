/** Something people get besides their pay. */
export interface Benefit {
  readonly name: string;
  readonly text?: string;
  /** In a year, in the market's currency. Leave it out for what has no price. */
  readonly worth?: number;
}

/** What a market can choose about this widget. */
export interface WhatYouGetOptions {
  readonly heading: string;
  readonly text: string;
  readonly benefits: readonly Benefit[];
}

export const WHAT_YOU_GET_DEFAULTS: WhatYouGetOptions = {
  heading: 'What you get, and what it is worth',
  text: 'Mark what matters to you. Some of it has a price, the rest you have to try.',
  benefits: [
    {
      name: '30 days off',
      text: 'And the birthday of your best friend, if you want it.',
    },
    {
      name: 'A ticket for bus and train',
      text: 'For the whole region, also on weekends.',
      worth: 780,
    },
    {
      name: 'Time to learn',
      text: 'Ten days a year and money for courses. You choose what.',
      worth: 1500,
    },
    {
      name: 'Lunch together',
      text: 'A kitchen that cooks every day, and nobody eats at the desk.',
      worth: 950,
    },
    {
      name: 'More for later',
      text: 'We add half of what you put aside for your pension.',
      worth: 1800,
    },
    {
      name: 'Months away',
      text: 'After three years you can leave for three months and come back.',
    },
    {
      name: 'Buying without our fee',
      text: 'Everything on {company}, for you and the people you live with.',
      worth: 200,
    },
    {
      name: 'A bicycle',
      text: 'Yours for as long as you work here, repairs included.',
      worth: 640,
    },
  ],
};

/** Fills the gaps. */
export function readWhatYouGetOptions(
  options: Partial<WhatYouGetOptions> = {},
): WhatYouGetOptions {
  return { ...WHAT_YOU_GET_DEFAULTS, ...options };
}
