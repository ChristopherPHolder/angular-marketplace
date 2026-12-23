/** What a market can choose about this widget. */
export interface UsageSpikesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const USAGE_SPIKES_DEFAULTS: UsageSpikesOptions = {
  title: 'Highest usage',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUsageSpikesOptions(
  options: Partial<UsageSpikesOptions> = {},
): UsageSpikesOptions {
  const chosen = { ...USAGE_SPIKES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
