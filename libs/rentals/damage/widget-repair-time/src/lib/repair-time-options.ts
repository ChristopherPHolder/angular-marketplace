/** What a market can choose about this widget. */
export interface RepairTimeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REPAIR_TIME_DEFAULTS: RepairTimeOptions = {
  title: 'Damage by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRepairTimeOptions(
  options: Partial<RepairTimeOptions> = {},
): RepairTimeOptions {
  const chosen = { ...REPAIR_TIME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
