/** What a market can choose about this widget. */
export interface NewCandidatesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_CANDIDATES_DEFAULTS: NewCandidatesOptions = {
  title: 'New candidates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewCandidatesOptions(
  options: Partial<NewCandidatesOptions> = {},
): NewCandidatesOptions {
  const chosen = { ...NEW_CANDIDATES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
