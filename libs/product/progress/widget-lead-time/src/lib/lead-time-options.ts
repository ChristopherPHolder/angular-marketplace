/** One level, and what it means. */
export interface LeadTimeLevel {
  readonly name: string;
  readonly text: string;
  readonly from: number;
}

/** What a market can choose about this widget. */
export interface LeadTimeOptions {
  readonly title: string;
  readonly attribute: string;
  readonly levels: readonly LeadTimeLevel[];
  readonly whenEmpty: 'hide' | 'say';
}

export const LEAD_TIME_DEFAULTS: LeadTimeOptions = {
  title: 'How long until you have it',
  attribute: 'lead-days',
  levels: [
    {
      name: 'Right away',
      text: 'It is in stock',
      from: 0,
    },
    {
      name: 'Soon',
      text: 'A few days',
      from: 3,
    },
    {
      name: 'A while',
      text: 'Some weeks',
      from: 10,
    },
    {
      name: 'Made to order',
      text: 'Plan well ahead',
      from: 30,
    },
  ],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readLeadTimeOptions(
  options: Partial<LeadTimeOptions> = {},
): LeadTimeOptions {
  return { ...LEAD_TIME_DEFAULTS, ...options };
}
