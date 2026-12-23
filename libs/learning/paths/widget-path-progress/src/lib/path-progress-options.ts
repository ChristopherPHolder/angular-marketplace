/** What a market can choose about this widget. */
export interface PathProgressOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PATH_PROGRESS_DEFAULTS: PathProgressOptions = {
  title: 'Path progress',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPathProgressOptions(
  options: Partial<PathProgressOptions> = {},
): PathProgressOptions {
  return { ...PATH_PROGRESS_DEFAULTS, ...options };
}
