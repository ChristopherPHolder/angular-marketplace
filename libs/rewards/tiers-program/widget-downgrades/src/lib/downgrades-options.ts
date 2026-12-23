/** What a market can choose about this widget. */
export interface DowngradesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DOWNGRADES_DEFAULTS: DowngradesOptions = {
  title: 'Losing their level',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDowngradesOptions(
  options: Partial<DowngradesOptions> = {},
): DowngradesOptions {
  const chosen = { ...DOWNGRADES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
