/** What a market can choose about this widget. */
export interface RemindersToSendOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REMINDERS_TO_SEND_DEFAULTS: RemindersToSendOptions = {
  title: 'Reminders to send',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRemindersToSendOptions(
  options: Partial<RemindersToSendOptions> = {},
): RemindersToSendOptions {
  const chosen = { ...REMINDERS_TO_SEND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
