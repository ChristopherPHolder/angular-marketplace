/** What a market can choose about this widget. */
export interface OfflineMessagesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OFFLINE_MESSAGES_DEFAULTS: OfflineMessagesOptions = {
  title: 'People who left a message',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOfflineMessagesOptions(
  options: Partial<OfflineMessagesOptions> = {},
): OfflineMessagesOptions {
  const chosen = { ...OFFLINE_MESSAGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
