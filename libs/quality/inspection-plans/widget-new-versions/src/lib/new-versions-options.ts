/** What a market can choose about this widget. */
export interface NewVersionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_VERSIONS_DEFAULTS: NewVersionsOptions = {
  title: 'New versions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewVersionsOptions(
  options: Partial<NewVersionsOptions> = {},
): NewVersionsOptions {
  const chosen = { ...NEW_VERSIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
