/** What a market can choose about this widget. */
export interface ProgramTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PROGRAM_TODAY_DEFAULTS: ProgramTodayOptions = {
  title: 'Coming up',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readProgramTodayOptions(
  options: Partial<ProgramTodayOptions> = {},
): ProgramTodayOptions {
  const chosen = { ...PROGRAM_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
