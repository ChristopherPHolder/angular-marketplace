/** What a market can choose about this widget. */
export interface ExpertOpinionOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPERT_OPINION_DEFAULTS: ExpertOpinionOptions = {
  title: 'What experts say',
  attribute: 'expert-opinions',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readExpertOpinionOptions(
  options: Partial<ExpertOpinionOptions> = {},
): ExpertOpinionOptions {
  return { ...EXPERT_OPINION_DEFAULTS, ...options };
}
