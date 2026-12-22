/** What a market can choose about this widget. */
export interface DescriptionOptions {
  readonly title: string;
  readonly lines: number;
  readonly delivery: string;
  readonly returns: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DESCRIPTION_DEFAULTS: DescriptionOptions = {
  title: 'About this one',
  lines: 5,
  delivery:
    'Sent within two working days, with a number to follow it. Large things come by appointment.',
  returns:
    'Send it back within 14 days, in the state you got it. The money is back a few days later.',
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDescriptionOptions(
  options: Partial<DescriptionOptions> = {},
): DescriptionOptions {
  const chosen = { ...DESCRIPTION_DEFAULTS, ...options };
  return {
    ...chosen,
    lines: Math.min(20, Math.max(2, chosen.lines)),
  };
}
