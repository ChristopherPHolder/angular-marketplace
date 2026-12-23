/** What a market can choose about this widget. */
export interface VisitsLeftOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const VISITS_LEFT_DEFAULTS: VisitsLeftOptions = {
  title: 'Contracts running',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readVisitsLeftOptions(
  options: Partial<VisitsLeftOptions> = {},
): VisitsLeftOptions {
  return { ...VISITS_LEFT_DEFAULTS, ...options };
}
