/** What a market can choose about this widget. */
export interface NotificationBellOptions {
  readonly title: string;
}

export const NOTIFICATION_BELL_DEFAULTS: NotificationBellOptions = {
  title: 'Notifications',
};

/** Fills the gaps. */
export function readNotificationBellOptions(
  options: Partial<NotificationBellOptions> = {},
): NotificationBellOptions {
  return { ...NOTIFICATION_BELL_DEFAULTS, ...options };
}
