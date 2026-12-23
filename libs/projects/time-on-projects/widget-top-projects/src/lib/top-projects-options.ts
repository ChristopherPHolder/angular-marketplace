/** What a market can choose about this widget. */
export interface TopProjectsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_PROJECTS_DEFAULTS: TopProjectsOptions = {
  title: 'Spend by project state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopProjectsOptions(
  options: Partial<TopProjectsOptions> = {},
): TopProjectsOptions {
  const chosen = { ...TOP_PROJECTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
