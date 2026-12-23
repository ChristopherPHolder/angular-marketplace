/** What a market can choose about this widget. */
export interface EndingSoonOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ENDING_SOON_DEFAULTS: EndingSoonOptions = {
  title: 'Phase-outs to prepare',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readEndingSoonOptions(
  options: Partial<EndingSoonOptions> = {},
): EndingSoonOptions {
  const chosen = { ...ENDING_SOON_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
