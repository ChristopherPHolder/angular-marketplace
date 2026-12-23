/** What a market can choose about this widget. */
export interface UnitsWithoutApproverOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNITS_WITHOUT_APPROVER_DEFAULTS: UnitsWithoutApproverOptions = {
  title: 'Places without a contact',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnitsWithoutApproverOptions(
  options: Partial<UnitsWithoutApproverOptions> = {},
): UnitsWithoutApproverOptions {
  const chosen = { ...UNITS_WITHOUT_APPROVER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
