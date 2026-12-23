/** What a market can choose about this widget. */
export interface UnopenedGiftsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNOPENED_GIFTS_DEFAULTS: UnopenedGiftsOptions = {
  title: 'Unopened gifts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnopenedGiftsOptions(
  options: Partial<UnopenedGiftsOptions> = {},
): UnopenedGiftsOptions {
  const chosen = { ...UNOPENED_GIFTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
