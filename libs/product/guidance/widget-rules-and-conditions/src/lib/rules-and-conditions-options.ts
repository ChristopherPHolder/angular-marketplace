/** What a market can choose about this widget. */
export interface RulesAndConditionsOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RULES_AND_CONDITIONS_DEFAULTS: RulesAndConditionsOptions = {
  title: 'Rules and conditions',
  attribute: 'conditions',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readRulesAndConditionsOptions(
  options: Partial<RulesAndConditionsOptions> = {},
): RulesAndConditionsOptions {
  return { ...RULES_AND_CONDITIONS_DEFAULTS, ...options };
}
