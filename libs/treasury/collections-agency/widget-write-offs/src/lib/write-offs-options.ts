/** What a market can choose about this widget. */
export interface WriteOffsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WRITE_OFFS_DEFAULTS: WriteOffsOptions = {
  title: 'Written off',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWriteOffsOptions(
  options: Partial<WriteOffsOptions> = {},
): WriteOffsOptions {
  const chosen = { ...WRITE_OFFS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
