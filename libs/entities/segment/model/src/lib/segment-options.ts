/** One of a few answers. The label is in English, for the `text` pipe. */
export interface SegmentOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type SegmentStatus = 'draft' | 'active' | 'paused' | 'archived';

/** In the order things usually go. */
export const SEGMENT_STATUSES: readonly SegmentOption<SegmentStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'active', label: 'In use', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
];

export type SegmentMatch = 'all' | 'any';

export const SEGMENT_MATCH_OPTIONS: readonly SegmentOption<SegmentMatch>[] = [
  { value: 'all', label: 'Whoever meets all conditions', tone: 'primary' },
  { value: 'any', label: 'Whoever meets one condition', tone: 'neutral' },
];

/** How to show an answer: `segmentOption(SEGMENT_STATUSES, segment.status)`. */
export function segmentOption<Value extends string>(
  options: readonly SegmentOption<Value>[],
  value: Value,
): SegmentOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
