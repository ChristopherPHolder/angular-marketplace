/** What a market can choose about this widget. */
export interface GettingWorseOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const GETTING_WORSE_DEFAULTS: GettingWorseOptions = {
  title: 'Getting worse',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readGettingWorseOptions(
  options: Partial<GettingWorseOptions> = {},
): GettingWorseOptions {
  const chosen = { ...GETTING_WORSE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
