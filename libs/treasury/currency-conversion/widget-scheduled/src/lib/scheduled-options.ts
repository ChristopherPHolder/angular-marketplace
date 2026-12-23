/** What a market can choose about this widget. */
export interface ScheduledOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SCHEDULED_DEFAULTS: ScheduledOptions = {
  title: 'Scheduled',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readScheduledOptions(
  options: Partial<ScheduledOptions> = {},
): ScheduledOptions {
  const chosen = { ...SCHEDULED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
