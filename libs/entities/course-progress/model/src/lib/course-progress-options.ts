/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CourseProgressOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CourseProgressStatus = 'started' | 'finished' | 'stopped';

/** In the order things usually go. */
export const COURSE_PROGRESS_STATUSES: readonly CourseProgressOption<CourseProgressStatus>[] =
  [
    { value: 'started', label: 'Under way', tone: 'primary' },
    { value: 'finished', label: 'Finished', tone: 'success' },
    { value: 'stopped', label: 'Put aside', tone: 'neutral' },
  ];

/** How to show an answer: `courseProgressOption(COURSE_PROGRESS_STATUSES, courseProgress.status)`. */
export function courseProgressOption<Value extends string>(
  options: readonly CourseProgressOption<Value>[],
  value: Value,
): CourseProgressOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
