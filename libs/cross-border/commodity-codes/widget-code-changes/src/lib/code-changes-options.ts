/** What a market can choose about this widget. */
export interface CodeChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CODE_CHANGES_DEFAULTS: CodeChangesOptions = {
  title: 'Code changes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCodeChangesOptions(
  options: Partial<CodeChangesOptions> = {},
): CodeChangesOptions {
  const chosen = { ...CODE_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
