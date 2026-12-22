/** What a market can choose about this widget. */
export interface ProfileCompletenessOptions {
  readonly title: string;
  /** For somebody whose profile says everything already. */
  readonly whenDone: 'say' | 'hide';
}

export const PROFILE_COMPLETENESS_DEFAULTS: ProfileCompletenessOptions = {
  title: 'What others know about you',
  whenDone: 'hide',
};

/** Fills the gaps. */
export function readProfileCompletenessOptions(
  options: Partial<ProfileCompletenessOptions> = {},
): ProfileCompletenessOptions {
  return { ...PROFILE_COMPLETENESS_DEFAULTS, ...options };
}
