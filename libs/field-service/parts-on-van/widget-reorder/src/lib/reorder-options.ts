/** What a market can choose about this widget. */
export interface ReorderOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REORDER_DEFAULTS: ReorderOptions = {
  title: 'To reorder',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReorderOptions(
  options: Partial<ReorderOptions> = {},
): ReorderOptions {
  const chosen = { ...REORDER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
