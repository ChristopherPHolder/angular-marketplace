/** What a market can choose about this widget. */
export interface MaverickSpendOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MAVERICK_SPEND_DEFAULTS: MaverickSpendOptions = {
  title: 'Spend outside agreements',
  target: 100000,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMaverickSpendOptions(
  options: Partial<MaverickSpendOptions> = {},
): MaverickSpendOptions {
  const chosen = { ...MAVERICK_SPEND_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(1000000, Math.max(1, chosen.target)),
  };
}
