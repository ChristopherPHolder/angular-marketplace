/** What a market can choose about this widget. */
export interface CompletionsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMPLETIONS_DEFAULTS: CompletionsOptions = {
  title: 'Challenges finished',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCompletionsOptions(
  options: Partial<CompletionsOptions> = {},
): CompletionsOptions {
  return { ...COMPLETIONS_DEFAULTS, ...options };
}
