/** What a market can choose about this widget. */
export interface UrgentJobsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const URGENT_JOBS_DEFAULTS: UrgentJobsOptions = {
  title: 'Urgent jobs',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUrgentJobsOptions(
  options: Partial<UrgentJobsOptions> = {},
): UrgentJobsOptions {
  const chosen = { ...URGENT_JOBS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
