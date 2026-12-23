/** What a market can choose about this widget. */
export interface EmptyAudiencesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EMPTY_AUDIENCES_DEFAULTS: EmptyAudiencesOptions = {
  title: 'Empty audiences',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readEmptyAudiencesOptions(
  options: Partial<EmptyAudiencesOptions> = {},
): EmptyAudiencesOptions {
  const chosen = { ...EMPTY_AUDIENCES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
