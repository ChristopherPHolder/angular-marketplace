/** One line in the studio. */
export interface RejectedMessagesRecord {
  readonly message: string;
  readonly partner: string;
  readonly reason: string;
}

/** What a market can choose about this widget. */
export interface RejectedMessagesOptions {
  readonly title: string;
  readonly rows: readonly RejectedMessagesRecord[];
}

export const REJECTED_MESSAGES_DEFAULTS: RejectedMessagesOptions = {
  title: 'Rejected messages',
  rows: [
    {
      message: 'Order 4471',
      partner: 'Wholesale Nord',
      reason: 'Unknown article number',
    },
    {
      message: 'Invoice 988',
      partner: 'Baltic Foods',
      reason: 'Missing tax rate',
    },
    {
      message: 'Delivery note 312',
      partner: 'Alpine Parts',
      reason: 'Wrong date format',
    },
  ],
};

/** Fills the gaps. */
export function readRejectedMessagesOptions(
  options: Partial<RejectedMessagesOptions> = {},
): RejectedMessagesOptions {
  return { ...REJECTED_MESSAGES_DEFAULTS, ...options };
}
