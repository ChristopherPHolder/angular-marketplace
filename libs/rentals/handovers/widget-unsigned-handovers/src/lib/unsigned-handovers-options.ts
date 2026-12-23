/** What a market can choose about this widget. */
export interface UnsignedHandoversOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNSIGNED_HANDOVERS_DEFAULTS: UnsignedHandoversOptions = {
  title: 'Handovers to sign',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnsignedHandoversOptions(
  options: Partial<UnsignedHandoversOptions> = {},
): UnsignedHandoversOptions {
  const chosen = { ...UNSIGNED_HANDOVERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
