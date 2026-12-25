/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CommentOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CommentStatus = 'published' | 'hidden';

/** In the order things usually go. */
export const COMMENT_STATUSES: readonly CommentOption<CommentStatus>[] = [
  { value: 'published', label: 'Published', tone: 'success' },
  { value: 'hidden', label: 'Hidden', tone: 'neutral' },
];

/** How to show an answer: `commentOption(COMMENT_STATUSES, comment.status)`. */
export function commentOption<Value extends string>(
  options: readonly CommentOption<Value>[],
  value: Value,
): CommentOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
