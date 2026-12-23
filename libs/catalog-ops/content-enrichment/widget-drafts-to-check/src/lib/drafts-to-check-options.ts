/** What a market can choose about this widget. */
export interface DraftsToCheckOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DRAFTS_TO_CHECK_DEFAULTS: DraftsToCheckOptions = {
  title: 'Texts to check',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDraftsToCheckOptions(
  options: Partial<DraftsToCheckOptions> = {},
): DraftsToCheckOptions {
  const chosen = { ...DRAFTS_TO_CHECK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
