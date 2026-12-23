/** What a market can choose about this widget. */
export interface BlockersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BLOCKERS_DEFAULTS: BlockersOptions = {
  title: 'Blockers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBlockersOptions(
  options: Partial<BlockersOptions> = {},
): BlockersOptions {
  const chosen = { ...BLOCKERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
