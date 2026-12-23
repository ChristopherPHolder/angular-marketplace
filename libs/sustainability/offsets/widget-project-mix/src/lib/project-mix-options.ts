/** What a market can choose about this widget. */
export interface ProjectMixOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PROJECT_MIX_DEFAULTS: ProjectMixOptions = {
  title: 'Certificates by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readProjectMixOptions(
  options: Partial<ProjectMixOptions> = {},
): ProjectMixOptions {
  const chosen = { ...PROJECT_MIX_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
