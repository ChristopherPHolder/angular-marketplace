/** What a market can choose about this widget. */
export interface NearestDropOffOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEAREST_DROP_OFF_DEFAULTS: NearestDropOffOptions = {
  title: 'Drop-off places',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNearestDropOffOptions(
  options: Partial<NearestDropOffOptions> = {},
): NearestDropOffOptions {
  const chosen = { ...NEAREST_DROP_OFF_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
