/** What a market can choose about this widget. */
export interface ViewingReminderOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const VIEWING_REMINDER_DEFAULTS: ViewingReminderOptions = {
  title: 'Your next viewing',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readViewingReminderOptions(
  options: Partial<ViewingReminderOptions> = {},
): ViewingReminderOptions {
  return { ...VIEWING_REMINDER_DEFAULTS, ...options };
}
