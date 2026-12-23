/** What a market can choose about this widget. */
export interface OpenJobsOptions {
  readonly heading: string;
  /** For so many days a job is called new. */
  readonly newDays: number;
  /** From so many days before the last one, the list says how long is left. */
  readonly lastDays: number;
}

export const OPEN_JOBS_DEFAULTS: OpenJobsOptions = {
  heading: 'Where you could start',
  newDays: 7,
  lastDays: 10,
};

/** Fills the gaps. */
export function readOpenJobsOptions(
  options: Partial<OpenJobsOptions> = {},
): OpenJobsOptions {
  return { ...OPEN_JOBS_DEFAULTS, ...options };
}
