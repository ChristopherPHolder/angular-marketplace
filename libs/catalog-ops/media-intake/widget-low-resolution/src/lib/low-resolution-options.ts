/** What a market can choose about this widget. */
export interface LowResolutionOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOW_RESOLUTION_DEFAULTS: LowResolutionOptions = {
  title: 'Pictures that were rejected',
  count: 8,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLowResolutionOptions(
  options: Partial<LowResolutionOptions> = {},
): LowResolutionOptions {
  const chosen = { ...LOW_RESOLUTION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
