/** What a market can choose about this widget. */
export interface PoliciesToConfirmOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const POLICIES_TO_CONFIRM_DEFAULTS: PoliciesToConfirmOptions = {
  title: 'Policies in force',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPoliciesToConfirmOptions(
  options: Partial<PoliciesToConfirmOptions> = {},
): PoliciesToConfirmOptions {
  return { ...POLICIES_TO_CONFIRM_DEFAULTS, ...options };
}
