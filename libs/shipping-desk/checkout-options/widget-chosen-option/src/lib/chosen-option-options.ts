/** What a market can choose about this widget. */
export interface ChosenOptionOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHOSEN_OPTION_DEFAULTS: ChosenOptionOptions = {
  title: 'Chosen options',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readChosenOptionOptions(
  options: Partial<ChosenOptionOptions> = {},
): ChosenOptionOptions {
  return { ...CHOSEN_OPTION_DEFAULTS, ...options };
}
