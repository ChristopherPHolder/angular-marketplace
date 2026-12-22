/** What a market can choose about this widget. */
export interface ViewingReminderOptions {
  readonly title: string;
}

export const VIEWING_REMINDER_DEFAULTS: ViewingReminderOptions = {
  title: 'Your next viewing',
};

/** Fills the gaps. */
export function readViewingReminderOptions(
  options: Partial<ViewingReminderOptions> = {},
): ViewingReminderOptions {
  return { ...VIEWING_REMINDER_DEFAULTS, ...options };
}
