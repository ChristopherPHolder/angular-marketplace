/** What a market can choose about this widget. */
export interface UpcomingLeaveOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UPCOMING_LEAVE_DEFAULTS: UpcomingLeaveOptions = {
  title: 'Not yet joined',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUpcomingLeaveOptions(
  options: Partial<UpcomingLeaveOptions> = {},
): UpcomingLeaveOptions {
  const chosen = { ...UPCOMING_LEAVE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
