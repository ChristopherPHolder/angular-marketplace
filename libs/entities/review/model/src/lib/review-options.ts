/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ReviewOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ReviewStatus = 'pending' | 'published' | 'hidden' | 'rejected';

/** In the order things usually go. */
export const REVIEW_STATUSES: readonly ReviewOption<ReviewStatus>[] = [
  { value: 'pending', label: 'In review', tone: 'warning' },
  { value: 'published', label: 'Published', tone: 'success' },
  { value: 'hidden', label: 'Hidden', tone: 'neutral' },
  { value: 'rejected', label: 'Rejected', tone: 'danger' },
];

/** How to show an answer: `reviewOption(REVIEW_STATUSES, review.status)`. */
export function reviewOption<Value extends string>(
  options: readonly ReviewOption<Value>[],
  value: Value,
): ReviewOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
