/** What a market can choose about this widget. */
export interface SkillGapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SKILL_GAPS_DEFAULTS: SkillGapsOptions = {
  title: 'Invited, not yet started',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSkillGapsOptions(
  options: Partial<SkillGapsOptions> = {},
): SkillGapsOptions {
  const chosen = { ...SKILL_GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
