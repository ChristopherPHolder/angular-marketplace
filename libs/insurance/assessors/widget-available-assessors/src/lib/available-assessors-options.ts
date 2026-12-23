/** What a market can choose about this widget. */
export interface AvailableAssessorsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVAILABLE_ASSESSORS_DEFAULTS: AvailableAssessorsOptions = {
  title: 'Available assessors',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAvailableAssessorsOptions(
  options: Partial<AvailableAssessorsOptions> = {},
): AvailableAssessorsOptions {
  const chosen = { ...AVAILABLE_ASSESSORS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
