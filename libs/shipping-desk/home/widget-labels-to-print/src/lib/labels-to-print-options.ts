/** What a market can choose about this widget. */
export interface LabelsToPrintOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LABELS_TO_PRINT_DEFAULTS: LabelsToPrintOptions = {
  title: 'Labels printed',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLabelsToPrintOptions(
  options: Partial<LabelsToPrintOptions> = {},
): LabelsToPrintOptions {
  return { ...LABELS_TO_PRINT_DEFAULTS, ...options };
}
