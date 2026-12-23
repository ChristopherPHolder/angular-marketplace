/** What a market can choose about this widget. */
export interface LeadTimeShiftsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LEAD_TIME_SHIFTS_DEFAULTS: LeadTimeShiftsOptions = {
  title: 'Suppliers by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLeadTimeShiftsOptions(
  options: Partial<LeadTimeShiftsOptions> = {},
): LeadTimeShiftsOptions {
  const chosen = { ...LEAD_TIME_SHIFTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
