/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ProjectOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ProjectStatus =
  | 'planned'
  | 'running'
  | 'paused'
  | 'done'
  | 'cancelled';

/** In the order things usually go. */
export const PROJECT_STATUSES: readonly ProjectOption<ProjectStatus>[] = [
  { value: 'planned', label: 'Planned', tone: 'neutral' },
  { value: 'running', label: 'Under way', tone: 'primary' },
  { value: 'paused', label: 'On hold', tone: 'warning' },
  { value: 'done', label: 'Done', tone: 'success' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

/** How to show an answer: `projectOption(PROJECT_STATUSES, project.status)`. */
export function projectOption<Value extends string>(
  options: readonly ProjectOption<Value>[],
  value: Value,
): ProjectOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
