/** What a market can choose about this widget. */
export interface InRepairOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const IN_REPAIR_DEFAULTS: InRepairOptions = {
  title: 'In the workshop',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInRepairOptions(
  options: Partial<InRepairOptions> = {},
): InRepairOptions {
  const chosen = { ...IN_REPAIR_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
