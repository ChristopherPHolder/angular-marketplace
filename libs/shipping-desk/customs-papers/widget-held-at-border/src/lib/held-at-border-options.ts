/** What a market can choose about this widget. */
export interface HeldAtBorderOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HELD_AT_BORDER_DEFAULTS: HeldAtBorderOptions = {
  title: 'Held at the border',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHeldAtBorderOptions(
  options: Partial<HeldAtBorderOptions> = {},
): HeldAtBorderOptions {
  const chosen = { ...HELD_AT_BORDER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
