import type { DemoHours } from '@marketplace/company-site/contact/util';

/** What a market can choose about this widget. */
export interface BookADemoOptions extends DemoHours {
  readonly heading: string;
  readonly text: string;
  /** What people can ask to see. */
  readonly topics: readonly string[];
}

export const BOOK_A_DEMO_DEFAULTS: BookADemoOptions = {
  heading: 'Choose a time',
  text: 'Half an hour by video, with somebody who uses it every day. You need nothing but a browser.',
  opens: '09:00',
  closes: '16:00',
  minutes: 30,
  days: 8,
  notice: 24,
  topics: [
    'Selling the first thing',
    'Prices, offers and discounts',
    'Orders and shipping',
    'Numbers and reports',
    'Making it look like us',
  ],
};

/** Fills the gaps. */
export function readBookADemoOptions(
  options: Partial<BookADemoOptions> = {},
): BookADemoOptions {
  return { ...BOOK_A_DEMO_DEFAULTS, ...options };
}
