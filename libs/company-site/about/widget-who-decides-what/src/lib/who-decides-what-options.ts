import { Unit } from '@marketplace/company-site/about/util';

/** What a market can choose about this widget. */
export interface WhoDecidesWhatOptions {
  readonly heading: string;
  readonly text: string;
  readonly units: readonly Unit[];
}

export const WHO_DECIDES_WHAT_DEFAULTS: WhoDecidesWhatOptions = {
  heading: 'Who decides what',
  text: 'Decisions belong to whoever knows most about them. Open a group to see who is in it.',
  units: [
    {
      name: 'Supervisory board',
      lead: 'Hedda Brandvik',
      decides: 'Who leads the company, and whether the fees may change',
    },
    {
      name: 'Management',
      lead: 'Ines Aldermoor',
      decides: 'Where we go, and what we don’t do',
      under: 'Supervisory board',
    },
    {
      name: 'Money and planning',
      lead: 'Tobiah Renn',
      decides: 'What we can afford',
      under: 'Management',
    },
    {
      name: 'Payments',
      decides: 'How money is held, and when it is paid out',
      under: 'Money and planning',
    },
    {
      name: 'Bookkeeping',
      decides: 'What every number in our reports means',
      under: 'Money and planning',
    },
    {
      name: 'Product and technology',
      lead: 'Mirela Okonjo-Faber',
      decides: 'What we build, and when it is good enough',
      under: 'Management',
    },
    {
      name: 'Search',
      decides: 'What people find first, never for money',
      under: 'Product and technology',
    },
    {
      name: 'Security',
      decides: 'When something has to be switched off, at any hour',
      under: 'Product and technology',
    },
    {
      name: 'Design',
      decides: 'Whether everybody can use it',
      under: 'Product and technology',
    },
    {
      name: 'People and places',
      lead: 'Jonte Vasquel',
      decides: 'How we work, and with whom',
      under: 'Management',
    },
    {
      name: 'Customer service',
      decides: 'What is fair when something went wrong, without asking',
      under: 'People and places',
    },
    {
      name: 'Hiring',
      decides: 'Who joins us, together with the team',
      under: 'People and places',
    },
  ],
};

/** Fills the gaps. */
export function readWhoDecidesWhatOptions(
  options: Partial<WhoDecidesWhatOptions> = {},
): WhoDecidesWhatOptions {
  return { ...WHO_DECIDES_WHAT_DEFAULTS, ...options };
}
