/** What a market can choose about this widget. */
export interface TechniciansOutOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TECHNICIANS_OUT_DEFAULTS: TechniciansOutOptions = {
  title: 'Technicians out',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTechniciansOutOptions(
  options: Partial<TechniciansOutOptions> = {},
): TechniciansOutOptions {
  const chosen = { ...TECHNICIANS_OUT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
