/** What a market can choose about this widget. */
export interface LiveActivityOptions {
  readonly title: string;
  readonly metric:
    | 'visitors'
    | 'orders'
    | 'new-listings'
    | 'open-claims'
    | 'revenue'
    | 'answer-time';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const LIVE_ACTIVITY_DEFAULTS: LiveActivityOptions = {
  title: 'Activity',
  metric: 'visitors',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readLiveActivityOptions(
  options: Partial<LiveActivityOptions> = {},
): LiveActivityOptions {
  return { ...LIVE_ACTIVITY_DEFAULTS, ...options };
}
