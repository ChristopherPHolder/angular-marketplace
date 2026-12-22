/** One of a few answers. The label is in English, for the `text` pipe. */
export interface TaskOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type TaskStatus = 'open' | 'doing' | 'waiting' | 'done' | 'cancelled';

/** In the order things usually go. */
export const TASK_STATUSES: readonly TaskOption<TaskStatus>[] = [
  { value: 'open', label: 'Open', tone: 'primary' },
  { value: 'doing', label: 'In progress', tone: 'warning' },
  { value: 'waiting', label: 'Waiting', tone: 'neutral' },
  { value: 'done', label: 'Done', tone: 'success' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type TaskKind =
  | 'approve'
  | 'check'
  | 'prepare'
  | 'follow-up'
  | 'maintenance'
  | 'other';

export const TASK_KIND_OPTIONS: readonly TaskOption<TaskKind>[] = [
  { value: 'approve', label: 'Approval', tone: 'warning' },
  { value: 'check', label: 'Check', tone: 'primary' },
  { value: 'prepare', label: 'Preparation', tone: 'neutral' },
  { value: 'follow-up', label: 'Follow-up', tone: 'neutral' },
  { value: 'maintenance', label: 'Maintenance', tone: 'neutral' },
  { value: 'other', label: 'Something else', tone: 'neutral' },
];

export type TaskPriority = 'low' | 'normal' | 'high';

export const TASK_PRIORITY_OPTIONS: readonly TaskOption<TaskPriority>[] = [
  { value: 'low', label: 'Low', tone: 'neutral' },
  { value: 'normal', label: 'Normal', tone: 'primary' },
  { value: 'high', label: 'High', tone: 'danger' },
];

export type TaskAboutKind =
  | 'order'
  | 'listing'
  | 'item'
  | 'user'
  | 'store'
  | 'venue-event';

export const TASK_ABOUT_KIND_OPTIONS: readonly TaskOption<TaskAboutKind>[] = [
  { value: 'order', label: 'Order', tone: 'neutral' },
  { value: 'listing', label: 'Listing', tone: 'neutral' },
  { value: 'item', label: 'Item', tone: 'neutral' },
  { value: 'user', label: 'Person', tone: 'neutral' },
  { value: 'store', label: 'Store', tone: 'neutral' },
  { value: 'venue-event', label: 'Event', tone: 'neutral' },
];

/** How to show an answer: `taskOption(TASK_STATUSES, task.status)`. */
export function taskOption<Value extends string>(
  options: readonly TaskOption<Value>[],
  value: Value,
): TaskOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
