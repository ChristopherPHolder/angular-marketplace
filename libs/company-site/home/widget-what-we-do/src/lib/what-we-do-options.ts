/** Somebody the company is there for, and what that means. */
export interface Audience {
  /** On the button: "I want to sell". */
  readonly name: string;
  readonly heading: string;
  readonly text: string;
  readonly points: readonly string[];
  readonly path?: string;
  readonly pathLabel?: string;
}

/** What a market can choose about this widget. */
export interface WhatWeDoOptions {
  readonly heading: string;
  readonly audiences: readonly Audience[];
}

export const WHAT_WE_DO_DEFAULTS: WhatWeDoOptions = {
  heading: 'What do you want to do?',
  audiences: [
    {
      name: 'Find something',
      heading: 'You see what it is before you pay for it',
      text: 'Every offer says what condition something is in, who sells it and what it costs in the end.',
      points: [
        'We hold your payment until it arrived',
        'You can ask before you decide',
        'What isn’t as described goes back',
      ],
      path: 'search/results',
      pathLabel: 'Look around',
    },
    {
      name: 'Sell something',
      heading: 'A few pictures, a price, and it is online',
      text: 'We suggest a price from what similar things sold for. You decide whether you follow it.',
      points: [
        'Being listed costs nothing',
        'We take our share only when it sells',
        'Your money arrives within three working days',
      ],
      path: 'selling/onboarding',
      pathLabel: 'Start selling',
    },
    {
      name: 'Work with us',
      heading: 'We grow with the people around us',
      text: 'Companies connect their stock, look after our customers nearby or build something on top of {company}.',
      points: [
        'One person who knows you',
        'An agreement you can read in ten minutes',
        'A way out that is as easy as the way in',
      ],
      path: 'company-site/contact',
      pathLabel: 'Talk to us',
    },
  ],
};

/** Fills the gaps. */
export function readWhatWeDoOptions(
  options: Partial<WhatWeDoOptions> = {},
): WhatWeDoOptions {
  return { ...WHAT_WE_DO_DEFAULTS, ...options };
}
