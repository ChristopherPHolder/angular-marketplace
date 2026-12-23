/** What a market can choose about this widget. */
export interface DueBackOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_BACK_DEFAULTS: DueBackOptions = {
  title: 'Next one due back',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDueBackOptions(
  options: Partial<DueBackOptions> = {},
): DueBackOptions {
  return { ...DUE_BACK_DEFAULTS, ...options };
}
