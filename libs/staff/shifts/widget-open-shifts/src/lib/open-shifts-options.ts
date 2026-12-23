/** What a market can choose about this widget. */
export interface OpenShiftsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_SHIFTS_DEFAULTS: OpenShiftsOptions = {
  title: 'Open shifts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenShiftsOptions(
  options: Partial<OpenShiftsOptions> = {},
): OpenShiftsOptions {
  const chosen = { ...OPEN_SHIFTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
