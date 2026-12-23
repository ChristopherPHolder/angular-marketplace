/** What a market can choose about this widget. */
export interface LabelsToPrintOptions {
  readonly title: string;
  readonly most: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LABELS_TO_PRINT_DEFAULTS: LabelsToPrintOptions = {
  title: 'Labels to print',
  most: 3,
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLabelsToPrintOptions(
  options: Partial<LabelsToPrintOptions> = {},
): LabelsToPrintOptions {
  return { ...LABELS_TO_PRINT_DEFAULTS, ...options };
}
