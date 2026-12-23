/** What a market can choose about this widget. */
export interface TechnicianOnTheWayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TECHNICIAN_ON_THE_WAY_DEFAULTS: TechnicianOnTheWayOptions = {
  title: 'On the way',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTechnicianOnTheWayOptions(
  options: Partial<TechnicianOnTheWayOptions> = {},
): TechnicianOnTheWayOptions {
  const chosen = { ...TECHNICIAN_ON_THE_WAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
