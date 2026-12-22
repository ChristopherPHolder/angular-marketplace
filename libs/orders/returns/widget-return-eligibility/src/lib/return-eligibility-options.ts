/** One level, and what it means. */
export interface ReturnEligibilityLevel {
  readonly name: string;
  readonly text: string;
  readonly from: number;
}

/** What a market can choose about this widget. */
export interface ReturnEligibilityOptions {
  readonly title: string;
  readonly levels: readonly ReturnEligibilityLevel[];
  readonly whenEmpty: 'hide' | 'say';
}

export const RETURN_ELIGIBILITY_DEFAULTS: ReturnEligibilityOptions = {
  title: 'Can you send it back?',
  levels: [
    {
      name: 'Too late',
      text: 'The 30 days are over. When something broke, look at the warranty',
      from: 0,
    },
    {
      name: 'Hurry a little',
      text: 'Put it in the post before the last day is over',
      from: 1,
    },
    {
      name: 'Take your time',
      text: 'Unpack it, try it, and decide then',
      from: 8,
    },
  ],
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readReturnEligibilityOptions(
  options: Partial<ReturnEligibilityOptions> = {},
): ReturnEligibilityOptions {
  return { ...RETURN_ELIGIBILITY_DEFAULTS, ...options };
}
