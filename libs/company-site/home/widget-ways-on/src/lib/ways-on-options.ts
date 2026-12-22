export interface WayOn {
  readonly title: string;
  readonly text?: string;
  /** Within the market, or another site. */
  readonly path: string;
}

/** What a market can choose about this widget. */
export interface WaysOnOptions {
  readonly heading: string;
  readonly ways: readonly WayOn[];
}

export const WAYS_ON_DEFAULTS: WaysOnOptions = {
  heading: 'Get to know us',
  ways: [
    {
      title: 'What we do',
      text: 'For whom we are here, and how large we are',
      path: 'company-site/home',
    },
    {
      title: 'Who we are',
      text: 'What we believe in, and how we earn our money',
      path: 'company-site/about',
    },
    {
      title: 'Work here',
      text: 'Open jobs, and what a week looks like',
      path: 'company-site/careers',
    },
    {
      title: 'Press',
      text: 'News, pictures and somebody who picks up the phone',
      path: 'company-site/press',
    },
    {
      title: 'Responsibility',
      text: 'What we use, what we save and what we still owe',
      path: 'company-site/responsibility',
    },
    {
      title: 'Investors',
      text: 'Reports, dates and the share',
      path: 'company-site/investors',
    },
    {
      title: 'Contact',
      text: 'The shortest way to the right person',
      path: 'company-site/contact',
    },
  ],
};

/** Fills the gaps. */
export function readWaysOnOptions(
  options: Partial<WaysOnOptions> = {},
): WaysOnOptions {
  return { ...WAYS_ON_DEFAULTS, ...options };
}
