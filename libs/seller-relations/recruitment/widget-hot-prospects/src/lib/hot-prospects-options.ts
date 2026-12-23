/** What a market can choose about this widget. */
export interface HotProspectsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HOT_PROSPECTS_DEFAULTS: HotProspectsOptions = {
  title: 'Hot prospects',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHotProspectsOptions(
  options: Partial<HotProspectsOptions> = {},
): HotProspectsOptions {
  const chosen = { ...HOT_PROSPECTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
