/** What a market can choose about this widget. */
export interface StageTrackerOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const STAGE_TRACKER_DEFAULTS: StageTrackerOptions = {
  title: 'Where it stands',
  attribute: 'stages',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readStageTrackerOptions(
  options: Partial<StageTrackerOptions> = {},
): StageTrackerOptions {
  return { ...STAGE_TRACKER_DEFAULTS, ...options };
}
