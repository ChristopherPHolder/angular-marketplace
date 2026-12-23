/** What a market can choose about this widget. */
export interface NextStopOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_STOP_DEFAULTS: NextStopOptions = {
  title: 'Your next stop',
  link: 'Open my tour',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextStopOptions(
  options: Partial<NextStopOptions> = {},
): NextStopOptions {
  return { ...NEXT_STOP_DEFAULTS, ...options };
}
