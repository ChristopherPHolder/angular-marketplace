/** What a market can choose about this widget. */
export interface ActiveInstructionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACTIVE_INSTRUCTIONS_DEFAULTS: ActiveInstructionsOptions = {
  title: 'Instructions in force',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readActiveInstructionsOptions(
  options: Partial<ActiveInstructionsOptions> = {},
): ActiveInstructionsOptions {
  const chosen = { ...ACTIVE_INSTRUCTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
