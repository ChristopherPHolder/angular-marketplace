/** What a market can choose about this widget. */
export interface CutOffTimeOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CUT_OFF_TIME_DEFAULTS: CutOffTimeOptions = {
  title: 'Next to sign off',
  link: 'Open next to sign off',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCutOffTimeOptions(
  options: Partial<CutOffTimeOptions> = {},
): CutOffTimeOptions {
  return { ...CUT_OFF_TIME_DEFAULTS, ...options };
}
