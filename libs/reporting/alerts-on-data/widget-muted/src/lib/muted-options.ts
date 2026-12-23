/** What a market can choose about this widget. */
export interface MutedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MUTED_DEFAULTS: MutedOptions = {
  title: 'Muted',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMutedOptions(
  options: Partial<MutedOptions> = {},
): MutedOptions {
  const chosen = { ...MUTED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
