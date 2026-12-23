/** What a market can choose about this widget. */
export interface ImprovedOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const IMPROVED_DEFAULTS: ImprovedOptions = {
  title: 'Suppliers on board',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readImprovedOptions(
  options: Partial<ImprovedOptions> = {},
): ImprovedOptions {
  return { ...IMPROVED_DEFAULTS, ...options };
}
