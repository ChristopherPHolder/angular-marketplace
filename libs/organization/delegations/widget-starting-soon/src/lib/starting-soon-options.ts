/** What a market can choose about this widget. */
export interface StartingSoonOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STARTING_SOON_DEFAULTS: StartingSoonOptions = {
  title: 'Newly added people',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStartingSoonOptions(
  options: Partial<StartingSoonOptions> = {},
): StartingSoonOptions {
  const chosen = { ...STARTING_SOON_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
