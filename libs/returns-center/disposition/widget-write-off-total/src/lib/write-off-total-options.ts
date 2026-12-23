/** What a market can choose about this widget. */
export interface WriteOffTotalOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WRITE_OFF_TOTAL_DEFAULTS: WriteOffTotalOptions = {
  title: 'Written off',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWriteOffTotalOptions(
  options: Partial<WriteOffTotalOptions> = {},
): WriteOffTotalOptions {
  const chosen = { ...WRITE_OFF_TOTAL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
