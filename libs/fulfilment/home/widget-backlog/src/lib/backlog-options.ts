/** What a market can choose about this widget. */
export interface BacklogOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BACKLOG_DEFAULTS: BacklogOptions = {
  title: 'Backlog',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBacklogOptions(
  options: Partial<BacklogOptions> = {},
): BacklogOptions {
  const chosen = { ...BACKLOG_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
