/** One line in the studio. */
export interface UnreadBulletinsRecord {
  readonly bulletin: string;
  readonly sent: string;
  readonly unread: string;
}

/** What a market can choose about this widget. */
export interface UnreadBulletinsOptions {
  readonly title: string;
  readonly rows: readonly UnreadBulletinsRecord[];
}

export const UNREAD_BULLETINS_DEFAULTS: UnreadBulletinsOptions = {
  title: 'Unread bulletins',
  rows: [
    {
      bulletin: 'Holiday shipping dates',
      sent: '2 December',
      unread: '18 %',
    },
    {
      bulletin: 'New fee schedule',
      sent: '24 November',
      unread: '34 %',
    },
    {
      bulletin: 'Safer packaging',
      sent: '9 November',
      unread: '41 %',
    },
  ],
};

/** Fills the gaps. */
export function readUnreadBulletinsOptions(
  options: Partial<UnreadBulletinsOptions> = {},
): UnreadBulletinsOptions {
  return { ...UNREAD_BULLETINS_DEFAULTS, ...options };
}
