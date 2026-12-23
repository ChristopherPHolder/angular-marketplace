/** What a market can choose about this widget. */
export interface MyProjectsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_PROJECTS_DEFAULTS: MyProjectsOptions = {
  title: 'My projects',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyProjectsOptions(
  options: Partial<MyProjectsOptions> = {},
): MyProjectsOptions {
  const chosen = { ...MY_PROJECTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
