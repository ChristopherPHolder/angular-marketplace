/** What a market can choose about this widget. */
export interface DimensionsOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DIMENSIONS_DEFAULTS: DimensionsOptions = {
  title: 'Will it fit?',
  attribute: 'measured-sizes',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readDimensionsOptions(
  options: Partial<DimensionsOptions> = {},
): DimensionsOptions {
  return { ...DIMENSIONS_DEFAULTS, ...options };
}
