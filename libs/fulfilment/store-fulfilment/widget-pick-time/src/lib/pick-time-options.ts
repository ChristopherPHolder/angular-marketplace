/** What a market can choose about this widget. */
export interface PickTimeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PICK_TIME_DEFAULTS: PickTimeOptions = {
  title: 'Work by way of delivery',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPickTimeOptions(
  options: Partial<PickTimeOptions> = {},
): PickTimeOptions {
  const chosen = { ...PICK_TIME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
