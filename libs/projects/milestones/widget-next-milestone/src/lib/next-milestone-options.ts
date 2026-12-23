/** What a market can choose about this widget. */
export interface NextMilestoneOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_MILESTONE_DEFAULTS: NextMilestoneOptions = {
  title: 'Next milestone',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextMilestoneOptions(
  options: Partial<NextMilestoneOptions> = {},
): NextMilestoneOptions {
  return { ...NEXT_MILESTONE_DEFAULTS, ...options };
}
