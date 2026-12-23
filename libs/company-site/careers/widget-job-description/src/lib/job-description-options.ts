/** What a market can choose about this widget. */
export interface JobDescriptionOptions {
  /** Shows who decides. */
  readonly showsManager: boolean;
}

export const JOB_DESCRIPTION_DEFAULTS: JobDescriptionOptions = {
  showsManager: true,
};

/** Fills the gaps. */
export function readJobDescriptionOptions(
  options: Partial<JobDescriptionOptions> = {},
): JobDescriptionOptions {
  return { ...JOB_DESCRIPTION_DEFAULTS, ...options };
}
