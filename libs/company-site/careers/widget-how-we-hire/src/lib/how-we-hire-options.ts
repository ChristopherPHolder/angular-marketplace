/** Something that happens between an application and a contract. */
export interface HiringStep {
  readonly name: string;
  /** How long it usually takes, waiting included. */
  readonly days?: number;
  readonly text?: string;
}

/** What a market can choose about this widget. */
export interface HowWeHireOptions {
  readonly heading: string;
  /** May say how long all of it takes: `{days}`. */
  readonly text: string;
  readonly steps: readonly HiringStep[];
}

export const HOW_WE_HIRE_DEFAULTS: HowWeHireOptions = {
  heading: 'From hello to a contract',
  text: 'About {days} days in all. You always know what comes next, and who you talk to.',
  steps: [
    {
      name: 'You write to us',
      days: 0,
      text: 'Ten minutes, without an account and without a formal letter.',
    },
    {
      name: 'Somebody reads it',
      days: 4,
      text: 'A person from the team you would join. No program sorts anybody out.',
    },
    {
      name: 'We talk',
      days: 5,
      text: 'Half an hour by phone or video. You ask as much as we do.',
    },
    {
      name: 'You try it out',
      days: 7,
      text: 'A day with the people you would work with. We pay for it.',
    },
    {
      name: 'You hear from us',
      days: 2,
      text: 'Yes with a contract, or no with a reason you can do something with.',
    },
  ],
};

/** Fills the gaps. */
export function readHowWeHireOptions(
  options: Partial<HowWeHireOptions> = {},
): HowWeHireOptions {
  return { ...HOW_WE_HIRE_DEFAULTS, ...options };
}
