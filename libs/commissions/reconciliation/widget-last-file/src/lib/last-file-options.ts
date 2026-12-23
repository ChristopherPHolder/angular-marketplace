/** What a market can choose about this widget. */
export interface LastFileOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAST_FILE_DEFAULTS: LastFileOptions = {
  title: 'From the last file',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLastFileOptions(
  options: Partial<LastFileOptions> = {},
): LastFileOptions {
  const chosen = { ...LAST_FILE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
