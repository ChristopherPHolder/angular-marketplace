/** What a market can choose about this widget. */
export interface SegmentSizeOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SEGMENT_SIZE_DEFAULTS: SegmentSizeOptions = {
  title: 'Size of segments',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSegmentSizeOptions(
  options: Partial<SegmentSizeOptions> = {},
): SegmentSizeOptions {
  return { ...SEGMENT_SIZE_DEFAULTS, ...options };
}
