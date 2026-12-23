/** What a market can choose about this widget. */
export interface ToDoListOptions {
  readonly title: string;
  /** Only what costs somebody money when it waits. */
  readonly onlyUrgent: boolean;
  readonly whenEmpty: 'hide' | 'say';
}

export const TO_DO_LIST_DEFAULTS: ToDoListOptions = {
  title: 'What to do next',
  onlyUrgent: false,
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readToDoListOptions(
  options: Partial<ToDoListOptions> = {},
): ToDoListOptions {
  return { ...TO_DO_LIST_DEFAULTS, ...options };
}
