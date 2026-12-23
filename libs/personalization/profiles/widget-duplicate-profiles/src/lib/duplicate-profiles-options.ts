/** What a market can choose about this widget. */
export interface DuplicateProfilesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUPLICATE_PROFILES_DEFAULTS: DuplicateProfilesOptions = {
  title: 'Possible duplicates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDuplicateProfilesOptions(
  options: Partial<DuplicateProfilesOptions> = {},
): DuplicateProfilesOptions {
  const chosen = { ...DUPLICATE_PROFILES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
