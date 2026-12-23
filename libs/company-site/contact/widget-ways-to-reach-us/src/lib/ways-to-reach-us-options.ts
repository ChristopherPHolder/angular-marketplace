import type { OpeningHours } from '@marketplace/toolkit/dates';

/** Something people come with, and the ways to somebody who can help. */
export interface ContactTopic {
  readonly name: string;
  readonly text?: string;
  /** A page that is quicker than any call, within the market. */
  readonly path?: string;
  readonly pathLabel?: string;
  readonly phone?: string;
  readonly email?: string;
  readonly takes?: string;
}

/** What a market can choose about this widget. */
export interface WaysToReachUsOptions {
  readonly heading: string;
  readonly text: string;
  readonly topics: readonly ContactTopic[];
  /** When somebody picks up the phone, on the clock of the company. */
  readonly hours: readonly OpeningHours[];
}

export const WAYS_TO_REACH_US_DEFAULTS: WaysToReachUsOptions = {
  heading: 'What is it about?',
  text: 'Choose the closest one. You see the way that is quickest, and how long it takes.',
  topics: [
    {
      name: 'Something I bought',
      text: 'We see the order right away when you ask from its page. That saves you explaining it.',
      path: 'orders/purchases/purchases',
      pathLabel: 'My orders',
      phone: '+00 555 0100',
      takes: 'An answer within three hours',
    },
    {
      name: 'Something I sell',
      text: 'Fees, payouts and listings. Your seller page has the numbers, we have the reasons.',
      path: 'selling/home',
      pathLabel: 'My seller page',
      email: 'sellers@mail.invalid',
      takes: 'An answer within a day',
    },
    {
      name: 'My account',
      text: 'Nobody from us ever asks for your password, also not on the phone.',
      path: 'account/security',
      pathLabel: 'Signing in and safety',
      phone: '+00 555 0100',
      takes: 'Somebody picks up within two minutes',
    },
    {
      name: 'Selling a lot, or for a company',
      text: 'You talk to one person from the first call to the first sale.',
      path: 'company-site/contact/talk-to-sales',
      pathLabel: 'Talk to sales',
      email: 'sales@mail.invalid',
      takes: 'A call within one working day',
    },
    {
      name: 'Seeing how it works',
      text: 'Half an hour by video. You say what you want to see.',
      path: 'company-site/contact/book-a-demo',
      pathLabel: 'Choose a time',
      takes: 'From tomorrow',
    },
    {
      name: 'A report or an interview',
      text: 'News, pictures and two people who may speak for {company}.',
      path: 'company-site/press',
      pathLabel: 'Press',
      email: 'press@mail.invalid',
      takes: 'A call back within two hours',
    },
    {
      name: 'Working here',
      text: 'Every open job says who decides about it. Ask them.',
      path: 'company-site/careers',
      pathLabel: 'Open jobs',
      email: 'jobs@mail.invalid',
      takes: 'An answer within ten days',
    },
  ],
  hours: [1, 2, 3, 4, 5].map((weekday) => ({
    weekday,
    opens: '08:00',
    closes: '18:00',
  })),
};

/** Fills the gaps. */
export function readWaysToReachUsOptions(
  options: Partial<WaysToReachUsOptions> = {},
): WaysToReachUsOptions {
  return { ...WAYS_TO_REACH_US_DEFAULTS, ...options };
}
