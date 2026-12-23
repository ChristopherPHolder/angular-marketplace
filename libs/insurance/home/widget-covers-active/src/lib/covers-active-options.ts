/** What a market can choose about this widget. */
export interface CoversActiveOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COVERS_ACTIVE_DEFAULTS: CoversActiveOptions = {
  title: 'Active covers',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCoversActiveOptions(
  options: Partial<CoversActiveOptions> = {},
): CoversActiveOptions {
  return { ...COVERS_ACTIVE_DEFAULTS, ...options };
}
