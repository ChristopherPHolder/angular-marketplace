/** What a market can choose about this widget. */
export interface AccessNotesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACCESS_NOTES_DEFAULTS: AccessNotesOptions = {
  title: 'How to get in',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAccessNotesOptions(
  options: Partial<AccessNotesOptions> = {},
): AccessNotesOptions {
  const chosen = { ...ACCESS_NOTES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
