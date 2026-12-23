/** What a market can choose about this widget. */
export interface OffTrackOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OFF_TRACK_DEFAULTS: OffTrackOptions = {
  title: 'Off track',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOffTrackOptions(
  options: Partial<OffTrackOptions> = {},
): OffTrackOptions {
  const chosen = { ...OFF_TRACK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
