/** What a market can choose about this widget. */
export interface JobDescriptionOptions {
  /** Shows who decides. */
  readonly showsManager: boolean;
  /** The email address applications go to. Empty: only what is said below. */
  readonly applyTo: string;
  /** What to write, or where to go instead. */
  readonly applyHint: string;
}

export const JOB_DESCRIPTION_DEFAULTS: JobDescriptionOptions = {
  showsManager: true,
  applyTo: 'jobs@mail.invalid',
  applyHint:
    'Tell us in a few sentences why this job, and add a page or a file that shows what you do.',
};

/** Fills the gaps. */
export function readJobDescriptionOptions(
  options: Partial<JobDescriptionOptions> = {},
): JobDescriptionOptions {
  return { ...JOB_DESCRIPTION_DEFAULTS, ...options };
}
