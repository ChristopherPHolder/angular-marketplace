/** What a market can choose about this widget. */
export interface ExposureTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPOSURE_TODAY_DEFAULTS: ExposureTodayOptions = {
  title: 'Exposure',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExposureTodayOptions(
  options: Partial<ExposureTodayOptions> = {},
): ExposureTodayOptions {
  const chosen = { ...EXPOSURE_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
