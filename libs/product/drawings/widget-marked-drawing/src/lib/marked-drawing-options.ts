/** What a market can choose about this widget. */
export interface MarkedDrawingOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MARKED_DRAWING_DEFAULTS: MarkedDrawingOptions = {
  title: 'The parts at a glance',
  attribute: 'marked-parts',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readMarkedDrawingOptions(
  options: Partial<MarkedDrawingOptions> = {},
): MarkedDrawingOptions {
  return { ...MARKED_DRAWING_DEFAULTS, ...options };
}
