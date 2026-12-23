/** What a market can choose about this widget. */
export interface RepairStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const REPAIR_STATUS_DEFAULTS: RepairStatusOptions = {
  title: 'Repair status',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRepairStatusOptions(
  options: Partial<RepairStatusOptions> = {},
): RepairStatusOptions {
  return { ...REPAIR_STATUS_DEFAULTS, ...options };
}
