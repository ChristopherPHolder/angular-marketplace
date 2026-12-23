/** What a market can choose about this widget. */
export interface CompletedOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMPLETED_DEFAULTS: CompletedOptions = {
  title: 'Goals reached',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCompletedOptions(
  options: Partial<CompletedOptions> = {},
): CompletedOptions {
  return { ...COMPLETED_DEFAULTS, ...options };
}
