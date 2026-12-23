/** What a market can choose about this widget. */
export interface LabourNeedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LABOUR_NEED_DEFAULTS: LabourNeedOptions = {
  title: 'Stores to staff',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLabourNeedOptions(
  options: Partial<LabourNeedOptions> = {},
): LabourNeedOptions {
  const chosen = { ...LABOUR_NEED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
