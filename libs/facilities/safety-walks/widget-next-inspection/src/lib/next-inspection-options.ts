/** What a market can choose about this widget. */
export interface NextInspectionOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_INSPECTION_DEFAULTS: NextInspectionOptions = {
  title: 'Next inspection',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextInspectionOptions(
  options: Partial<NextInspectionOptions> = {},
): NextInspectionOptions {
  return { ...NEXT_INSPECTION_DEFAULTS, ...options };
}
