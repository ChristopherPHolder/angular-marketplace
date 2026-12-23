/** What a market can choose about this widget. */
export interface MisroutedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISROUTED_DEFAULTS: MisroutedOptions = {
  title: 'Sent to the wrong place',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMisroutedOptions(
  options: Partial<MisroutedOptions> = {},
): MisroutedOptions {
  const chosen = { ...MISROUTED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
