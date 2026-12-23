/** What a market can choose about this widget. */
export interface ExpiringSkillsOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_SKILLS_DEFAULTS: ExpiringSkillsOptions = {
  title: 'Next skill to expire',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readExpiringSkillsOptions(
  options: Partial<ExpiringSkillsOptions> = {},
): ExpiringSkillsOptions {
  return { ...EXPIRING_SKILLS_DEFAULTS, ...options };
}
