/** What a market can choose about this widget. */
export interface SlowRulesOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SLOW_RULES_DEFAULTS: SlowRulesOptions = {
  title: 'Size of the traces',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSlowRulesOptions(
  options: Partial<SlowRulesOptions> = {},
): SlowRulesOptions {
  return { ...SLOW_RULES_DEFAULTS, ...options };
}
