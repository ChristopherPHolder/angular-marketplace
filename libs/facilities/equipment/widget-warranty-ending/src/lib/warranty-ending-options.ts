/** What a market can choose about this widget. */
export interface WarrantyEndingOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WARRANTY_ENDING_DEFAULTS: WarrantyEndingOptions = {
  title: 'Next service due',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWarrantyEndingOptions(
  options: Partial<WarrantyEndingOptions> = {},
): WarrantyEndingOptions {
  return { ...WARRANTY_ENDING_DEFAULTS, ...options };
}
