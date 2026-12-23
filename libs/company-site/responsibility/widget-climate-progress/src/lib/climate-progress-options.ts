/** What a market can choose about this widget. */
export interface ClimateProgressOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLIMATE_PROGRESS_DEFAULTS: ClimateProgressOptions = {
  title: 'Our climate goal',
  target: 100,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readClimateProgressOptions(
  options: Partial<ClimateProgressOptions> = {},
): ClimateProgressOptions {
  const chosen = { ...CLIMATE_PROGRESS_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(10000, Math.max(1, chosen.target)),
  };
}
