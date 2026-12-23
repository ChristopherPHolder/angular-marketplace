/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CourseOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CourseStatus = 'draft' | 'published' | 'archived';

/** In the order things usually go. */
export const COURSE_STATUSES: readonly CourseOption<CourseStatus>[] = [
  { value: 'draft', label: 'Being written', tone: 'neutral' },
  { value: 'published', label: 'Published', tone: 'success' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
];

export type CourseLevel = 'starter' | 'advanced' | 'everyone';

export const COURSE_LEVEL_OPTIONS: readonly CourseOption<CourseLevel>[] = [
  { value: 'starter', label: 'Starter', tone: 'success' },
  { value: 'advanced', label: 'Advanced', tone: 'warning' },
  { value: 'everyone', label: 'Everyone', tone: 'neutral' },
];

/** How to show an answer: `courseOption(COURSE_STATUSES, course.status)`. */
export function courseOption<Value extends string>(
  options: readonly CourseOption<Value>[],
  value: Value,
): CourseOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
