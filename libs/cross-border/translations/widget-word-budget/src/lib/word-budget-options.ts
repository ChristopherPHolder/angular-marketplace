/** What a market can choose about this widget. */
export interface WordBudgetOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WORD_BUDGET_DEFAULTS: WordBudgetOptions = {
  title: 'Translation progress',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWordBudgetOptions(
  options: Partial<WordBudgetOptions> = {},
): WordBudgetOptions {
  return { ...WORD_BUDGET_DEFAULTS, ...options };
}
