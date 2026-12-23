/** One line in the studio. */
export interface CommentsReceivedPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface CommentsReceivedOptions {
  readonly title: string;
  readonly rows: readonly CommentsReceivedPoint[];
}

export const COMMENTS_RECEIVED_DEFAULTS: CommentsReceivedOptions = {
  title: 'Comments received',
  rows: [
    {
      label: 'Selling second-hand electronics',
      value: 214,
    },
    {
      label: 'Fair reviews',
      value: 163,
    },
    {
      label: 'Account security',
      value: 58,
    },
  ],
};

/** Fills the gaps. */
export function readCommentsReceivedOptions(
  options: Partial<CommentsReceivedOptions> = {},
): CommentsReceivedOptions {
  return { ...COMMENTS_RECEIVED_DEFAULTS, ...options };
}
